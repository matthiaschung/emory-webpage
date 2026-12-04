STUDY STUDIO — Grade 9 Quiz Library
===================================

This package contains all 12 HTML quizzes across 6 subjects:
Biology, Geometry, Theology, English, Spanish, and Health & Wellness.
The latest addition is Theology Unit 4: Introduction to the Sacraments
(102 questions from three photographed lecture-note pages).

YOUR SHARED WEBSITE
https://matthiaschung.github.io/emory-webpage/study-studio/

The quiz library lives inside the existing matthiaschung/emory-webpage GitHub
repository. It does not appear in the main navigation. The GitHub Pages action
publishes it from the study-studio/ directory. If the link is not available
right after an update, allow GitHub Pages time to deploy.

HOW TO SHARE
Send the website URL above to your daughter. On iPhone she can open the link
in Safari and select Share > Add to Home Screen. It also works in a desktop
browser. All quizzes support offline use if downloaded, although the full site
should be hosted to use the iPhone conveniently.

HOW TO USE LOCALLY
Unzip the package and open index.html on your computer. The quiz library's
sort and subject filters work with its included JavaScript and data files.

HOW TO UPDATE THE WEBSITE
New HTML quizzes go in study-studio/quizzes/. Add their metadata to both
study-studio/assets/quizzes.json and the QUIZZES array at the beginning of
study-studio/assets/site.js. The GitHub Pages workflow already copies the
study-studio/ folder into the published site. You can ask ChatGPT to update
this repository directly when adding more quizzes.

PRIVACY AND PROGRESS
This is an unlisted link, NOT a private/password-protected page. The files are
also in the public GitHub repository. Avoid including students' personal
information. The pages request that search engines not index them, but this
is not a security control.

Favorites and recently opened quizzes are stored in the individual browser's
local storage. Scores are calculated inside each quiz and are not synchronized
across computers or phones.
