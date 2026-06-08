import os
import urllib.request
import urllib.parse
import time

def get_tts(text):
    url = f"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q={urllib.parse.quote(text)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        return response.read()

paragraphs = [
    "بسم الله الرحمن الرحيم. مُدِيرَنَا الفاضِل، مُعَلِّمِينَا الأجلاء، زملائي الطلاب. يُسعِدُنا أَنْ نُقَدِّم إذاعتنا من رحاب مدرستنا المصرية العريقة، ولنبدأ مع خير كلام، آيات من الذكر الحكيم.",
    "والآن مع قَبَسٍ من نور النبوة، والحديث الشريف؛ لنتعلم منه حُسْنَ الخُلُقِ وطيب المعاملة مع جيراننا في مصرنا الحبيبة.",
    "هل تعلم عَزِيزِي الطالب، أَنَّ نهر النيل هو شريان الحياة في بلدنا مصر؟ وأَنَّ أجدادنا الفراعنة قاموا ببناء حضارة عظيمة أبهرت العالم بعلومها.",
    "حكمة اليوم تقول: العلم يرفع بيتا لا عِمَاد له. فلنجتهد في دروسنا لنرفع راية وطننا مصر عَالِيًا.",
    "وفي الختام، ندعو الله أَنْ يحفظ مصرنا الغالية، وأَنْ يُوَفِّقَنَا لما فيه الخير. نتمنى لكم يوما دراسيا مثمرا."
]

for idx, p in enumerate(paragraphs):
    print(f"Generating audio radio{idx}.mp3...")
    with open(f'radio{idx}.mp3', 'wb') as f:
        chunks = [c.strip() for c in p.split('.') if c.strip()]
        for chunk in chunks:
            try:
                f.write(get_tts(chunk))
                time.sleep(1)
            except Exception as e:
                print(f"Failed to download chunk '{chunk}':", e)
    print(f"Processed radio{idx} successfully.")

print("Finished generating all radio files!")
