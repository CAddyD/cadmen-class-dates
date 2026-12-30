#!/usr/bin/env python3
"""Builds seats.json: seat counts per 2-day class, per city. Counts only, never names."""
import datetime
import json
import os
import sys
import urllib.error
import urllib.request

TOKEN = os.environ["GHL_ACADEMY_TOKEN"]
LOCATION = os.environ["GHL_ACADEMY_LOCATION_ID"]
STUDENT_CALENDAR = "GBaEuIinyNaKAvoUKEIH"
EDUCATOR_CALENDAR = "M8paxCKI9TDaiMUVOHcn"
CAP = 3
DAYS_AHEAD = 100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "seats.json")
DEAD = {"cancelled", "canceled", "invalid", "noshow", "no_show"}
# Days a city's shop already holds a CADMEN event (the Look and Learns),
# so the calendar never shows a class over them.
# Look and Learn days in each host shop: no class is offered over them.
# Dec 30: moved from Jan 10 to Sunday Jan 17, 2027.
EVENT_DAYS = {"calgary": ("2027-01-17",), "montreal": ("2027-01-17",)}


def events(calendar_id, start_ms, end_ms):
    url = ("https://services.leadconnectorhq.com/calendars/events"
           f"?locationId={LOCATION}&calendarId={calendar_id}&startTime={start_ms}&endTime={end_ms}")
    req = urllib.request.Request(url, headers={
        "Authorization": "Bearer " + TOKEN, "Version": "2021-04-15",
        "Accept": "application/json", "User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return json.loads(r.read() or b"{}").get("events", [])
    except urllib.error.HTTPError as e:
        sys.exit(f"calendar read failed: HTTP {e.code}")


def city_of(ev):
    text = ((ev.get("title") or "") + " " + (ev.get("address") or "")).lower()
    if "calgary" in text:
        return "calgary"
    if "montreal" in text or "montréal" in text:
        return "montreal"
    return "mississauga"


def day(iso):
    return datetime.date.fromisoformat(iso[:10])


def main():
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-5))).date()
    start = datetime.datetime.combine(today, datetime.time(0), datetime.timezone.utc)
    start_ms = int(start.timestamp() * 1000) - 86400000
    end_ms = start_ms + (DAYS_AHEAD + 2) * 86400000
    cities = {c: {"classes": {}, "busy": set()} for c in ("mississauga", "calgary", "montreal")}

    for ev in events(STUDENT_CALENDAR, start_ms, end_ms):
        if (ev.get("appointmentStatus") or "").lower() in DEAD or ev.get("deleted"):
            continue
        if not ev.get("startTime") or not ev.get("endTime"):
            continue
        a, b = day(ev["startTime"]), day(ev["endTime"])
        if (b - a).days != 1 or b < today:
            continue
        who = ev.get("contactId") or ev.get("id")
        cities[city_of(ev)]["classes"].setdefault((a, b), set()).add(who)

    for ev in events(EDUCATOR_CALENDAR, start_ms, end_ms):
        if (ev.get("appointmentStatus") or "").lower() in DEAD or ev.get("deleted"):
            continue
        if not ev.get("startTime") or not ev.get("endTime"):
            continue
        a, b = day(ev["startTime"]), day(ev["endTime"])
        d = a
        while d <= b and (d - a).days < 7:
            if d >= today:
                cities[city_of(ev)]["busy"].add(d)
            d += datetime.timedelta(days=1)

    for name, days in EVENT_DAYS.items():
        for iso in days:
            d = day(iso)
            if d >= today:
                cities[name]["busy"].add(d)

    out = {"updated": today.isoformat(), "cap": CAP, "cities": {}}
    for name, c in cities.items():
        out["cities"][name] = {
            "classes": [{"d": [a.isoformat(), b.isoformat()], "booked": min(len(who), CAP)}
                        for (a, b), who in sorted(c["classes"].items())],
            "busy": sorted(d.isoformat() for d in c["busy"]),
        }
    new = json.dumps(out, indent=1) + "\n"
    old = open(OUT).read() if os.path.exists(OUT) else ""
    if new != old:
        with open(OUT, "w") as f:
            f.write(new)
    print("classes:", {k: len(v["classes"]) for k, v in out["cities"].items()},
          "changed:", new != old)


if __name__ == "__main__":
    main()
