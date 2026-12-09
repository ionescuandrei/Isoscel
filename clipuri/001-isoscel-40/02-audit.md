# Audit matematic: Capcana unghiului de 40° (versiunea scriptului: 2026-12-09)
VERDICT: APROBAT

## Calcule verificate
- Cazul 1: 180 − 40 = 140; 140 : 2 = 70 → 40°, 70°, 70°, suma 180 ✔
- Cazul 2: 40 + 40 = 80; 180 − 80 = 100 → 40°, 40°, 100°, suma 180 ✔
- 100° la bază: 100 + 100 = 200 > 180, imposibil; 100° în vârf: (180 − 100) : 2 = 40 → 100°, 40°, 40° ✔
- 60°: vârf (180 − 60) : 2 = 60; bază 180 − 120 = 60 → același triunghi 60°, 60°, 60° ✔

## Condiții și cazuri particulare
- Pentru un unghi dat α (0 < α < 180): ca vârf există mereu, bazele fiind (180 − α) : 2; ca unghi de la bază există doar dacă 180 − 2α > 0, adică α < 90°.
- Deci: α ≥ 90° → un singur răspuns; α < 90°, α ≠ 60° → două; α = 60° → unul (echilateral).
- „Două laturi egale, deci unghiurile de la bază sunt egale”: teorema unghiurilor opuse laturilor congruente ✔

## Ambiguități și riscuri în comentarii
- „Echilateralul nu e isoscel” → în manualele românești isoscel înseamnă cel puțin două laturi congruente; echilateralul e caz particular.
- „Care e baza?” → baza e latura opusă unghiului dintre laturile egale; vârful e unghiul opus bazei.

## Răspunsul la întrebarea de final
Un singur răspuns: 90°, 45°, 45°. Ca unghi de la bază, 90 + 90 = 180, deci vârful ar avea 0°, imposibil.
