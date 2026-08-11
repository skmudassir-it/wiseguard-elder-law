#!/usr/bin/env python3
"""Generate all site images via FAL.ai queue (flux/dev). Submit -> poll status_url -> GET response_url -> download images[0].url."""
import json, os, sys, time, urllib.request, urllib.error

KEY = open("/tmp/fal_key.txt").read().strip()
API = "https://queue.fal.run/fal-ai/flux/dev"
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "images")
os.makedirs(OUT, exist_ok=True)

STYLE = ("soft natural window light, warm respectful professional elder-law consulting aesthetic, "
         "deep slate blue and warm bronze color palette, photorealistic, cinematic, high detail, "
         "no text, no words, no letters, no watermark, no logos, no placeholders")

IMAGES = [
    ("hero.jpg", "landscape_16_9",
     "Elder law attorney in a tailored slate-blue suit warmly reviewing estate documents with a smiling senior couple at a polished wooden desk in a bright modern office, soft blurred bookshelves and family photos behind"),
    ("family.jpg", "landscape_16_9",
     "Three generations of a family, grandparents, adult daughter and young grandchild, laughing together on a sunlit porch of a classic brick family home, warm bronze autumn light, cozy and safe feeling"),
    ("estate-planning-for-seniors.jpg", "landscape_16_9",
     "Close view of an attorney's hands guiding a senior couple through a large estate planning document on a walnut desk, fountain pen, reading glasses, soft window light, calm professional atmosphere"),
    ("medicaid-planning.jpg", "landscape_16_9",
     "Professional advisor in slate blue suit explaining a chart of asset protection options to an attentive elderly woman in a bright consultation room, glass wall, warm neutral tones"),
    ("guardianship-and-conservatorship.jpg", "landscape_16_9",
     "Compassionate female attorney holding hands with a grateful elderly man across a table, supportive family member beside them, bright airy office, soft natural light, bronze accents"),
    ("wills-and-trusts.jpg", "landscape_16_9",
     "Elegant flat lay of a signed will and trust documents with a gold wax seal, fountain pen, reading glasses and a small bronze scale of justice on a light oak desk, soft daylight"),
    ("long-term-care-planning.jpg", "landscape_16_9",
     "Senior woman in a comfortable armchair smiling with a caregiver and a planning consultant reviewing a care plan binder together in a bright sunlit living room, plants, warm tones"),
    ("elder-fraud-protection.jpg", "landscape_16_9",
     "Focused financial counselor showing a concerned elderly couple a secure tablet screen with shield icons, bright modern office, reassuring warm atmosphere, slate blue and bronze palette"),
    ("veterans-benefits-planning.jpg", "landscape_16_9",
     "Proud elderly veteran in a cardigan with a service pin talking with a professional advisor at a desk, framed flag softly blurred in background, warm respectful lighting"),
    ("about.jpg", "landscape_16_9",
     "Warm portrait of a diverse team of elder law attorneys and paralegals smiling in a bright modern glass office lounge, one holding a folder, natural light, professional and approachable"),
    ("project-1.jpg", "landscape_16_9",
     "Happy senior couple signing papers at a bright kitchen table with an attorney, family home in soft focus through the window, celebratory warm afternoon light"),
    ("project-2.jpg", "landscape_16_9",
     "Elderly woman in a cozy armchair with her adult daughter reviewing approval letter documents, relieved and smiling, bright living room, soft golden light"),
    ("project-3.jpg", "landscape_16_9",
     "Lawyer and grandson discussing a tablet with fraud protection dashboard beside an elderly man's hospital bed... bedside table with documents, calm reassuring scene"),
    ("cta.jpg", "landscape_16_9",
     "Bright elegant law office conference table with a warm cup of coffee and two notepads, large windows with soft blurred city view, inviting consultation setting, bronze and slate tones"),
    ("og.jpg", "landscape_16_9",
     "Elegant wide banner of a law office desk corner with a bronze scale of justice and stacked legal documents, soft gradient background in slate blue and warm bronze, professional and calm"),
]

HEADERS = {"Authorization": "Key " + KEY, "Content-Type": "application/json"}


def http_json(url, method="GET", body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, headers=HEADERS, method=method)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())


def download(url, path):
    req = urllib.request.Request(url, headers={"User-Agent": "curl/8"})
    with urllib.request.urlopen(req, timeout=120) as r:
        with open(path, "wb") as f:
            f.write(r.read())


def gen_one(name, size, prompt):
    full = prompt + ". " + STYLE
    for attempt in range(3):
        try:
            sub = http_json(API, "POST", {"prompt": full, "image_size": size})
            status_url = sub.get("status_url")
            response_url = sub.get("response_url") or sub.get("url")
            for _ in range(200):
                time.sleep(3)
                st = http_json(status_url)
                status = st.get("status")
                if status == "COMPLETED":
                    res = http_json(response_url) if response_url else st
                    imgs = res.get("images") or []
                    if imgs:
                        download(imgs[0]["url"], os.path.join(OUT, name))
                        print(f"OK  {name} ({os.path.getsize(os.path.join(OUT, name))} bytes)", flush=True)
                        return True
                    print(f"WARN {name}: completed but no images in response {str(res)[:200]}", flush=True)
                    return False
                if status in ("FAILED", "ERROR", "CANCELLED"):
                    print(f"FAIL {name} attempt {attempt+1}: {str(st)[:200]}", flush=True)
                    break
            else:
                print(f"TIMEOUT {name} attempt {attempt+1}", flush=True)
        except Exception as e:
            print(f"ERR  {name} attempt {attempt+1}: {e}", flush=True)
            time.sleep(5)
    return False


def main():
    ok = 0
    for name, size, prompt in IMAGES:
        if gen_one(name, size, prompt):
            ok += 1
    print(f"DONE {ok}/{len(IMAGES)} images in {OUT}", flush=True)
    sys.exit(0 if ok == len(IMAGES) else 1)


if __name__ == "__main__":
    main()
