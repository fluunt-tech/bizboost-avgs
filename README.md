# BIZ & BOOST AVGS · Statische Startseite

Der Nachbau umfasst die öffentliche Startseite von bizboost.de. Angebotsseiten, Blogartikel und weitere Inhalte sind über ihre bestehenden URLs verlinkt. Die Startseite verwendet eigene Styles und lokal gespeicherte Bilder. Das mobile Menü und die 14 FAQ funktionieren ohne WordPress. Der Calendly-Kalender lädt nach Auswahl von „Kalender hier laden“. Der direkte Terminlink ist auch ohne JavaScript verfügbar.

## Lokal ansehen

Im Projektordner `python -m http.server 3000` starten und `http://localhost:3000/` aufrufen.

## SEO und Betrieb

- Übernommen sind der öffentliche Seitentitel, die Meta-Beschreibung, der Robots-Metatag, die Canonical-URL, die Google-Verifizierungskennung, Open Graph, Twitter Cards und die Favicons.
- Die JSON-LD-Typen CollectionPage, WebSite und Organization sind eingebunden. Die irrtümlich auf einen Blogartikel verweisende BreadcrumbList der Live-Startseite wurde aus dem Startseiten-Schema entfernt. Die FAQ sind als aufklappbarer HTML-Text im Dokument enthalten.
- robots.txt, der XML-Sitemap-Index, seine vier Teil-Sitemaps und die RSS-Sitemap entsprechen dem öffentlich abrufbaren Stand vom 14. Dezember 2026. Sie enthalten auch URLs zu den bestehenden Unterseiten und Artikeln.
- Die vorgesehene Produktionsadresse ist https://bizboost.de/. Falls die Startseite dort ausgetauscht wird, müssen die bestehenden Unterseiten, Sitemap-Endpunkte und Weiterleitungen vom bisherigen Hosting weiter bereitgestellt werden. Die mitgelieferten Sitemaps sind Momentaufnahmen. Für laufende Änderungen sind die dynamischen Sitemaps des Hostings maßgeblich.
- WordPress, nicht öffentliche Plugin-Einstellungen, Search-Console-Daten und Analytics wurden nicht migriert. Der Nachbau lädt keinen Analytics- oder LinkedIn-Tracker. Er erzeugt keine Verfügbarkeitsangaben für Coachingplätze.
