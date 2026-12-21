import sys
sys.path.insert(0, "audio")
import numpy as np
import tts_google as T
st = T.st
voices = ["fr-fr-tutor-5", "fr-fr-tutor-4", "fr-fr-tutor-12", "fr-fr-tutor-11", "fr-fr-assistant-5"]
text = "Étape deux, la mise à jour : chaque centroïde se déplace vers la moyenne de ses points. La somme des distances au carré passe de 407 à 249."
parts = []
for v in voices:
    y = T.trim(T.synthesize(text, v, "fr"))
    parts += [y, np.zeros(int(1.0 * st.SR), np.float32)]
    print(v, round(len(y) / st.SR, 1), "s")
st.write_wav(T.ROOT / "out" / "audition" / "fr-voices.wav", np.concatenate(parts))
