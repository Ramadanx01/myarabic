import os
import urllib.request
import urllib.parse

def get_tts(text):
    url = f"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q={urllib.parse.quote(text)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        return response.read()

parts = [
    "فِي يَوْمٍ مِنَ الْأَيَّامِ، كَانَ أَسَدٌ نَائِمًا فِي الْغَابَةِ، فَصَعِدَ فَأْرٌ صَغِيرٌ عَلَى ظَهْرِهِ.",
    "فَاسْتَيْقَظَ الْأَسَدُ غَاضِبًا وَأَمْسَكَ بِالْفَأْرِ وَكَادَ أَنْ يَأْكُلَهُ.",
    "بَكَى الْفَأْرُ وَقَالَ: أَرْجُوكَ اعْفُ عَنِّي، فَقَدْ أَنْفَعُكَ يَوْمًا مَا.",
    "ضَحِكَ الْأَسَدُ مِنْ كَلَامِهِ وَتَرَكَهُ. وَبَعْدَ أَيَّامٍ، وَقَعَ الْأَسَدُ فِي شَبَكَةِ صَيَّادٍ.",
    "فَسَمِعَ الْفَأْرُ زَئِيرَهُ، وَجَاءَ مُسْرِعًا وَقَرَضَ حِبَالَ الشَّبَكَةِ بَأَسْنَانِهِ وَأَنْقَذَ الْأَسَدَ.",
    "فَعَلِمَ الْأَسَدُ أَنْ لَا يَسْتَهِينَ بِالضَّعِيفِ."
]

print("Generating audio story...")
with open('story.mp3', 'wb') as f:
    for part in parts:
        try:
            f.write(get_tts(part))
            print("Processed chunk successfully.")
        except Exception as e:
            print("Failed to download chunk:", e)
print("Finished! Saved as story.mp3")
