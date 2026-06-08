import os
import urllib.request
import urllib.parse

def get_tts(text):
    url = f"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q={urllib.parse.quote(text)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        return response.read()

parts = [
    "بسم الله الرحمن الرحيم، والصلاة والسلام على أشرف الأنبياء والمرسلين.",
    "مديرنا الفاضل، معلمينا الأجلاء، زملائي الطلاب..",
    "يسعدنا أن نقدم لكم إذاعتنا المدرسية لهذا اليوم المشرق بنور العلم،",
    "ولنبدأ مع آيات عطرة من الذكر الحكيم."
]

print("Generating audio radio model...")
with open('radio.mp3', 'wb') as f:
    for part in parts:
        try:
            audio_data = get_tts(part)
            f.write(audio_data)
            print(f"Processed chunk {parts.index(part) + 1}/{len(parts)} successfully.")
        except Exception as e:
            print(f"Failed to download chunk {parts.index(part) + 1}:", e)
print("Finished! Saved as radio.mp3")
