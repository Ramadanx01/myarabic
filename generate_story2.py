import os
import urllib.request
import urllib.parse

def get_tts(text):
    url = f"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q={urllib.parse.quote(text)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        return response.read()

parts = [
    "فِي يَوْمٍ مِنَ الْأَيَّامِ، كَانَ هُنَاكَ غُرَابٌ عَطْشَانٌ يَبْحَثُ عَنِ الْمَاءِ.",
    "وَجَدَ الْغُرَابُ جَرَّةً فِيهَا قَلِيلٌ مِنَ الْمَاءِ، وَلَكِنَّهُ لَمْ يَسْتَطِعْ أَنْ يَصِلَ إِلَيْهِ.",
    "فَكَّرَ الْغُرَابُ قَلِيلًا، ثُمَّ بَدَأَ يَجْمَعُ الْحِجَارَةَ الصَّغِيرَةَ وَيَرْمِيهَا دَاخِلَ الْجَرَّةِ.",
    "شَيْئًا فَشَيْئًا، ارْتَفَعَ الْمَاءُ إِلَى أَعْلَى الْجَرَّةِ، فَشَرِبَ الْغُرَابُ حَتَّى ارْتَوَى.",
    "وَهَكَذَا تَعَلَّمْنَا أَنَّ التَّفْكِيرَ الذَّكِيَّ وَالْمُثَابَرَةَ يُحَقِّقَانِ النَّجَاحَ."
]

print("Generating audio story2...")
with open('story2.mp3', 'wb') as f:
    for part in parts:
        try:
            f.write(get_tts(part))
            print("Processed chunk successfully.")
        except Exception as e:
            print("Failed to download chunk:", e)
print("Finished! Saved as story2.mp3")
