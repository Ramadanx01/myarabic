import os
import urllib.request
import urllib.parse

def get_tts(text):
    url = f"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q={urllib.parse.quote(text)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        return response.read()

parts = [
    "فِي يَوْمٍ مِنَ الْأَيَّامِ، كَانَ هُنَاكَ فَلَّاحٌ مِصْرِيٌّ نَشِيطٌ يَزْرَعُ أَرْضَهُ عَلَى ضِفَافِ نَهْرِ النِّيلِ.",
    "كَانَ يَزْرَعُ الْقَمْحَ وَالْقُطْنَ، وَيَسْقِي زَرْعَهُ مِنْ مِيَاهِ النِّيلِ الْعَذْبَةِ.",
    "وَفِي أَحَدِ الْأَيَّامِ، لَاحَظَ الْفَلَّاحُ أَنَّ مِيَاهَ النَّهْرِ قَدِ انْحَسَرَتْ قَلِيلًا عَنْ أَرْضِهِ.",
    "لَمْ يَسْتَسْلِمْ، بَلْ قَامَ بِحَفْرِ قَنَاةٍ صَغِيرَةٍ بِحِكْمَةٍ لِتُوصِلَ الْمَاءَ إِلَى مَحَاصِيلِهِ.",
    "فَنَمَا الزَّرْعُ وَاخْضَرَّتِ الْأَرْضُ، وَتَعَلَّمْنَا أَنَّ الصَّبْرَ وَالْعَمَلَ الْجَادَّ يَجْلِبَانِ الْخَيْرَ، وَأَنَّ مِيَاهَ النِّيلِ هِيَ شِرْيَانُ الْحَيَاةِ."
]

print("Generating audio story3...")
with open('story3.mp3', 'wb') as f:
    for part in parts:
        try:
            f.write(get_tts(part))
            print("Processed chunk successfully.")
        except Exception as e:
            print("Failed to download chunk:", e)
print("Finished! Saved as story3.mp3")
