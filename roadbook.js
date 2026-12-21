(function(){
'use strict';
const DEVICE_CACHE="wpk-roadbook-live-v12",DEVICE_CORE=['./','index.html','rb.html','datenschutz.html','unfallbericht.pdf','abrtpl.js','config.js','receipts.js','layout.css','roadbook.css','qr.js','zip.min.js','pdf-lib.min.js','lib/supabase.js','roadbook.js','favicon-32.png','favicon-64.png','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/Inter-Regular.woff','fonts/Inter-Medium.woff','fonts/Inter-SemiBold.woff','fonts/InterDisplay-Bold.woff','fonts/InterDisplay-ExtraBold.woff'];
(function(){var b=document.body,s=document.createElement('div');s.id='scr';[].slice.call(b.childNodes).forEach(function(n){if(n.nodeType===1&&/^(SCRIPT|STYLE)$/.test(n.tagName))return;s.appendChild(n);});b.insertBefore(s,b.firstChild);['tabbar','toasts'].forEach(function(id){var e=document.getElementById(id);if(e)b.appendChild(e);});})();
var SCR=document.getElementById('scr');
var LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAV8AAAFKCAMAAACNcKybAAABIFBMVEUAAAAgSkHjBhP+/v6+FSISMChYdnAgSkGQpKDK1NL46On////1wsXlFiLxo6j////40NPoNT/////xg4kvVU3qRE7uY2z///90jYfnJTH///8dRDyrubb///9KbGX////ulJnzsrbvc3rsVF08YVnCJDDKQUuDmJOdsKxmg3zGMj5NZF7OUFnfipHWbXW5xsTSXmfae4MSMCjEy8khPTVrfnkgSkEVNS2OoZ2grKkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAp7wAlAAAAYHRSTlMA///+////QP///4/////V//8Q/////7n//yf//0X/Zv///////////////////////7////8Qn//vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4n0K0AAAZzElEQVR42u2d6YKisLKAR2IzEBG13dDBXVvt1t5m5tx73v/FTgBlCQkkEDYn+TXjgu1nUaktVT9+yBVez4tOZzqddhYShfg17/QA6JvX69UA02fJQyzcVQ/A9aXtrRfQkUgErsUUwX1pB8uQgMUtJLrGZzuyPgHoSRUhiq752sYXWMPeXMIpiG67bW66fSDNCAF0D23SeoeKYoKVRJRnV6PIrmdBzBRlKHe5HBbZFBg0uo4CHiuKMgEductl89Q6AF7aCQtMEF9lDKUZkVE1XNuJyxg6fJWBNCMyCO8UbF6T8bb7Hl8FmRH1ArxAMRInSOIu9M/Fom4CsALws522wE65ATZqY6ctOlMUIgF9w1gP3bU2DAM9AHrTzmpeH+FdH1LxvoKBcl/1sNNWUwCguR13FXwNxtu1gxnF/arfLBYp+1rI/q0R4HkHgM1kpiSs2WTddxjP6y+8aG024b99W60h7Bg7w66Svrq7NQS96hAjs+GzzbQ888xfkyoBz3twqzCvwbZfFeIOMA5seD8Bdi9WCHgFNl2Fa82GSIpXz+Xrhq824zL7+N+8g52qNgxT4V9jE4ByhRhtbC+seNsgfkMOqnHlnjPhdXQxEuISCaO77MCM9x0Q7shqAHdgV8m6JrCs+Anaga9t9mVsiDtHFYDBVsmxEOEyTMtnZrvh5lzslJoAXoBZHr5IS4Be4e7nHPRfOPC215Bm+5QOuNNXcq6ZUbSSWDGbZd460O/JAZw2ST3cTZ9CRXgFzDbX+krYUgblmml51cNNSWwKtN477FbvbcEki6hcwPnVw32fKyqM3QHvnHjfk2WmVE+utxXDV5kVkw1HhsNLW6T4uoBLi6bNhaiHexCwUwu876nfaV1awF2UerjJheiqxSx4U8UXrU1ZKaPeUCBf4bnETHjfGW7Jbr9XknoYiOTrKOG5SLz9AzfeAzSZJKFTTuxBEbtE1nwh6eXH276yhVO2pajg3loRvYSlujIpBxR5YNR4Rq956kEo4GkWvG2TNRo4K8FIW0FFqSvgTia8F0rgjPRnFh+I6JlF8EXm5UoA3ksGvO2+wWFNFq8edoXwRZvHKndI5z0L3iuHuzQo3AYuRj2IUBELrmQF/+bmrsItiKmp1BPwnDcgec8KcXmjRfN9Lko9eIDn5foVTtiXzxwqmu8KdJVaAu6A1yx4X7i0AzLQCta/041S5MrsKq+4Upkh24EvVjUu2n7AKrQU4a5ytlTiHKwz4b1CPmdp0is6M9QtlK8yy5ZK7PUz4b3wJhLX0waFfsUFqbL5bShlzKvt+p36J44V4YmYOXcy8658Oe/GbsHmg8jMUIKnzLvH9YxMeE3IG6nagYaFfslRQPDMaTtk0g7v/Ht10eGdAkK/pLuQb497zuYXvwD+LwNXPxoX+iVGUTpcN9UhE15+S35XsHexKkU9uHvcgsNkzOJZHLj3Nkc99BoZ+iXmwp8L3dwO/SwFzAWrh1Bspzt21qwGKjhb3GEDB1nuqucS1MNgu+kDfzmHNovgPGC0grNtbmYWvIrRKTy24xyfgJvr5eJuKS+Xz+vagA7m9UTw1jdk20sybW5mpn16ULBz8Qy2iO6aYGu+vF+dk7DGcCwwOsFULZNpczOzBanMwmM7MMkPfX13TsIixsIiPZ1iNreMeLtF5+Y76WedDp+IMUw5ksye8JwX4bllxIsUVtGhX7b81uv7BjUr2ApAnFot88wf9T2YcJfRoukUnZhnl5VPEwpAPEtz4zrctWbI7h1k3W+fi1a/fP4nOgprTLpF2hD8YcnXzHgLF19evq4Uo9Ybuba7ZC9jCrljDv2ZUlPxRcqOfy85vKPtLocQj5NMzgVvNdQ7MLpKXcUX2UKZkgRIT8B1Zk286YmzzdbAzFE4UPwJzk62LEH78AWBORBuBHPaZgcjR+q7jLpULgMCvzP7wBiL1XvPPZNP9cJBgZaioPhDO/O6GNkIUxUfX9zsi7vbSjSuvijnWOylnY/wLEtQcJ47bnbYgGF5+aocApwpExMQ7gOTX4rIAszjWlwAHJcQyhPSFaada71DOBQiwHOOUuprLt3Amw3MqSHe8wE+XPlliSTAHcjhsm0LDoMIjaFd8gFuv254xYkgwOzi+w76g8LDeEIBv+QE3P6EnCGsuABPDeaNbd2toB6u7AN82Lde84lwLK/Iasjk3diY0yg1A9y+cIlwF8+Ls4kv788oqBiuFoD5btx1L4P4vkCYvxZ8XEGPWs62YgI2nlnUf2IS32smb6YqzwJvi/eeHzAynCaZypoXDPfPS26r7KZ8q2kN3cnraNwDhl1WGylSpVWO8OY7L5b3mFb/NT/gT9Z8QlhBrFIDO4KEl6vKUHx3ZRFKGOmIHa+CSBVfQcKLomarJvQ0T0mXs0W2hj1W8RUlvGU7FsSBEpf8IswWmR37mjBFfEUJb/V43VlJAkT4wmSo3e/VZPG9iBLeqvpWZ5mJwqCEx8y1oUniixw2QcJbE7yuFjZeBSjhVEt4OE0VX+R0CxJe1Nu1NqN60XCJ/Erimpo6v508o4sv+pE2XWGtVDppExA7ZSoJcD3k9pZT4HiNWRZU8f0EUFRjCtQ3N9Ewe3bmS5a5+yF/OTdhVLrUTW9sQYs8vBq547yBqQIT3Qo0Ewias5LNC5dwPj38klJ653gYtMDZl4A4b5DMTFK9C38mUNlxdzTG3cxlDqeUjjoGBFl8X/pg2BXXC3OVqBiMSWUGMhpVBr8+r9er4a77+SJnra/Xr8vlNY8ZgY7+zkniizKmhrCjNduEXq6uYhhU5IE8o/GF0ztQb8zexDkht/Mm7qEHoffs5vp+OWQp3UcGWqdfqFHmzjRIEN0+XgiKAD+XNr8QGohosnU/GE+G5u0419eFrEjXdL6EpDFKg2yEHb4bUoV3gYtuaV7IonObX8i1Q0+GDuW++f4St9NMaoQnXvPwJc4oU8Z9ivA6QwRphfiFAp47syH76122vWW2cyFvvl7YAI8BLr5oXxNmlHVNMJ0T4fYSD5IUBtj5YGhO8hYXbE2H8ftruiGM+B7wYIPAfY1kNrjfcT0oP1DB8sEcjDfosFFwLDQOuDtxTzzDr9dIkYqwfW1MGui1YPyOwgHPVwLh3r8hGtAJ74gxwOjIMzSH4/EQibpx8f01U5RqGBgx1eBpPsbzZWIBO0buuoguJs6AzhviFxgCvIXBENWd4RG+ivPXZkjxLmJsuTSfOMDuPN7i+ns6AzpdJRA0F5lhgYUx+v9nhiJXOt1eoHjnnjW02Q4qCRYvkOhuC+7PNUBKYPPp+8pjGMttoNl8ooLoPt35YoVmu3ttFmbVROMdB6ZA0Q0DNAC8egctJyQtO+tDIT0wnVmrPYTVme2OvKPNcDeoLN3h+N7rmVLSmqHdboPO+0wouWVTQJNRpMoRVMNAzruIPje5ADt0t12lxNVFBinqNjGh5heGuS+/GQtum5kVsKN2J0rpawITpHSSR4IHphshF96XNBNgRNfYKRWsQeJIoMyAZ0h0+5MibsZZhmJAh+64Crqo0XJyJ1wTZpBA5AiSA2HV9IZGerciuk6wMIUfx1CQAG6xJhAfYGdXq4ouaia0Tq2Y2nJ5h8he2Ey6Sl26m6OMZRW7Wuj+T2OxZtUQswlyWqC5K0WrMQJGhU9bpcrVhUbuVzhy67AFxnZQ2rbBMowR1eQMu0q1K/3+HyS+ojverl0fYjgud19OrXlHZZGbmVL5GqY2bBgCJ4k6w7CiSOZw46RGnIzgoPQ/O62LIlK8/bFSh0W20Ga7cCNx4uobJgJf0Q2Y0kWxcsUb9jDiXnB3CPphFbxxstKRVbFe6yb2CEaqwewqdVlbMI45zWHmTrx4otRrbRMaIdVHNdzv/6iRNgh3QJm5+Y5BzfAqCTU9i15tVIN/s4ViEN11UO3gwjVrBzepAz4S3jpYDfifuwul0G+qy4si7JQ6LmNKb+5bx7/47sah6hrPWa8z3NhB6fAxihrtazEnDSXK3DSnG6KBE6W2i2KcLSqM5KRqiK3ipJXHHlzbsuupeBOMM+ckZg2FF9W2bhwHAjoVVDMX7t8/T09Pf6yiIuTFGGf107y3+kqgf/y/+vakI4fMh+utN7vMdGsu48wxG+ojC6io0i01+60d1X0LLQcm+r+tPkWXI8TGpP7G2bxXl+1i4Amtbh/fWk+/Wrf1C6H8+xZB+6sVCPFwVm/jbCWsFiaf1DqRRCS0f0cuQJ+uBzjCNvxg6yg8zS7UOEMb27ByXTtE1ak+2gChvwK2vwjU//7O1R+7UOOsaqtsNnEGkui2NcLlsxUT4NgT/ltadhHVDAKMs0o3NjcnBn4f1T9PRAENA6Y8HN3rdjUzzpBu2FbK1rbeSKqVfYU1s7vXdWtknCG7oRInqLvz2I6i5tYvbroRHeGoCQ2ASv26iHG2yj6pII8JNuw7OgFjm0F0ycbFX71KkzhsnCG8pQuuW4Sg4X5CVtElAq5STUSMs7KVrxMOR0qh9fQkTHTJgJFJXJGawIyzTnnxyIFzNsiOC64AuiTCjproTyqPnC2yj+LhhquNioJLBOyFfwYVR86QBTEuoc6fAlcYXdyOCEziUmOY5MjZsGCdS4MrlC5RhF0hLulADjWtuSrOg3PD4TS4gulSAKPAm11Wqo6S1lzkbq5P1QvkDU286CYSRoh1AafQM6c1HSW8K+L8GskUK5IuFbAnxUUXqNJrzpAS3oo+4mq/PZVON4nw0x/VdgqsJ7Mqas5WAi1hdPIJHFvV0CUbEv4aocSzw1igHLuVsF5roefEmTeCLGF09lr/+1Qd3SQR9kyKo513lPtsjJKvKK99q4ztTaedTmc1T2lFLcISnvTB77dq6aYTRg70X+23UyK84agQRlC3jqD2Page08XimaMJ6iT/aUuaOVYm3RQl4UNGkvz7Xok93I3HAxJTB6ovqS7UxWKReR5Azt5LdqsedBlEONAXb0fE+Xeo8h3e2rTd/vf7t308qm9vTz8FzAPo5tC7NaLLRTgQaG9ZR+v2r+jN+FPAPICMCQ1Ue1cHvZuXcPL6KWLqTRZXA52HgGrt6AonLICvo4QnGbY1q5Z0BRMWwpd7l0PnIf77p650hRL+KarT95pDNaxR37DvGtMVSPinsAnSPKoBed0Uvq0arV814susgZ1WuY7/8l1n4RVH+KeoCfMD1iblPc+T+a4/XRGIf4oab8zbKve7EXS9MrYa8IWs+9oPCt/a4s2HWBDfjsHUzDUUTf5uDt08iqI0vo7whuNy33W1GsQyFsR3avLONvlulPBm1hWi+A65hDfCt9XElU7ZKyYohS9pMM93I4WXBPqXz9r9d/QLCeLbG3IJb8C39eBLEF9Az8MNyIN5vh9BeGvAd0geD+HybbUk33x8UbSBUkHx/Q8Ib+F8J/SpUv/3T+AVxHcBuuRxifQxUT9bkm++8E7yuETBfNWleDZLVc192eL4Jo9LTOar3uoItOChkR76qpbureChE7AI17GiL9tr93VUvS4G8U/+cN/hVzLo/hP+e7mgF8U3cVxiKt9ljO8IfeXga2m351X/EfT0KX4dPfoyNdoNEeraGX+HhnVM1MlPwI/jvkq+O5jWbTVZP8T4uqSsRL6ozorCd0Tm664PKwtf9ym1Kr7IY0udf8jH1/b+byXyBfqIzLeVwBc4Nd2Z+BLvmGL4RsOTyGNLr2bj4nu6fyMrkS+Aywx8I78LF9/w/lAe3wlk6cTMxPfGz/K/0DIKaoS/AahZ+IZ+lxtG6Gxk57D9oN2Vwln7CN64L50vmpfINHyWg28Mrw8q9gYQNSNuUo3zdS6rnk+QIMEaJra4YLtP7H3Cx7L5MukGPr7LGN4kvpF7VsdsLEzIVT2mSql8z5EndFYFIZgvm27g4kvAm8gXlbzS+I5iSuSI3+lUvmrkiXMlfFl1Aw/fUVxHpvANbVcY31ZcSR+xO52Rr1qFfpix6gYOviM9vscT+C7J9kA63xaMSj2n/Ja1v22YfIoMfIl443xxy2AZ5qsl8dWihhgjX532smL4Ouk3Bp+Cn69NxEvjC3HADHxVMl9kmqkWijWQ+VqxHaFovl0jJd6QiS9Zeql89b0etdM4+J6IboRG5Lsk2YKF8t1w6QZmviDmRyTzDdS1t/Uw8D1GSbLwtdjxiuKbHIvMzddO43u8f/kQYJuJ70f0sXS+o/s7zuXFz6Yd7rcw8T1SAMf4asHNa4cA6xjOON89iF4qna/FapoJ5Dv/UQxf1SIDTuIbBIOAns7XJvtv4BZjJ+mHD+bNTVx+syi+ASybmW8oXgHS+Fp4oIbBPhsxB3cawNeXlgjgZL44YDrfZUwPsNi/Z4pV00i+wYZlJ/DFHLUlme8Se8CKRXlT+YKwBmIAXHu+wQ4UsofS+LaWeohvixw/C6KMoTudia//m9sPwDckjBYz37CdRua7twEhMMfGN/iT7AfgG1KnFjPf1sim87XOpxB+fd/i5RuE3bQH4BsySq3ol13S+YbstFZifug0IqUpVG+dtT35J9UBmxNXb74WZqXenSY8EdEiSp3FwBdPssfSmCqZ7wj7i5rJV8MSlfcSBza+d0OKzhdaafUlNL6+kRYO8jeX7227simJNArf1hJGHsX4fhBEL8b3SFP5J0AsCWgmX2/HtnHhSePr/i5kvh8W0XjVaCUOMb4jN9r8MWqi/h3Fd+dleCvRyDcvKZ1gx/miSTpUoaPyPca0wbK8/JtovvdCx/DmYyXt1CN3tydSO35EXpUalVHv6xj7E2K/hdpU/6IZq7nxh5asX5d8JV/JV/KVfCVfyVfylXwlX8lX8pV8JV/JV/KVfCVfyVfylXwl33L4LmlNM1KWSskTBamk48PxXd4ycMvktJyl2ZF+I1pyDi+4ttfYBEZylqhFSeRqoXNzxEpJ9Epb06xG8lVJ5+FVctsNcsMAlVohFiszGZHrskGoXIBU5sByBu7B+OqZ+KqUx1vhcgFV8i2Kr0qu5Hs4vvGyE61EvrF2MCxNYhrFt0XjC72t7KwSztifqddG+5P3vj32i3jLUvE32CS+2uPxPaeXQ9OuQO5ukPx4INhRM+Jh+aol8w0Mi3CTu3+c70gcXw0Qz2qwFLA/Lt9WMXxDPGnXl3zz8A0APxbfPSoZrQVf34x4BL72KdLOlMZX9fqN7IXw9YqJQ4EFm9guYfkIfIlLpUmWxcVXu8V5LPJn6piXqB2jDZRUcu+PR+arcfGlHbGg8Q3baSP/5S3JVxTfcIRtKfmK5xs+mL98FL6Oijy58QCq/XBvNCWGL8T5wuBly6AHmP0IfIu0f90ozkd8f6NcSYsdzGdoMSf9Cwb7NyLmGGDJVzBfzByWfEXxPRJ3Vck3N9+4o2ZJvgL5qvSuleiA9z/B935m+LyPxX9t10xAYYwTK1//BPKeypfQ2euB8sdqejsMgoeis/LFDWMSX9+MeES+x3L5nomK5tbn8xH5auXy1SiK3H58vqdC+X4k83XNiMfmi0feCT3+4nwtStfmM+UdVL7OZzSU7+i2hY9ID+4jI/BCzUbC1ZIj36a414uEM02xa4cev7/h/o699xip9nWfNkRL1le3ZH215Cv5Sr6Sr+Qr+Uq+kq/kK/lKvpKv5Cv5Sr6Sr+Qr+Uq+kq/k+yh81WjGoRXkGm5pift/tdjx3304N7FMarjuXUnzjglY/uUprz7a5BxLI88HaPi8Mf9kKlbVfIpNSNDCyTI/PwfRWWNrmTDkU8OydlD/0M6jyHXJU2y15vNdho7+Ynz12BQ2Mt97MY/Kyvf2+sjkMqzJhtrc85sRvl6pzG3MVZwvNgkzwvcjdrYAqjx8Q/i02CepzT2fFeZ7r0SCVL6RHgRaOPeukQZmcfH1r/0Rk9YH4atHTlYT+Ya/thYft6s7jYto5y9JOhV9sHrCyiZ0SoefpvO1owfXMb4QF0oSX4/J2cZmNiXyDUok8RFe2GuXzeZ7wvoCYHzjI76pfEOHf5j43j8aLxXCTJlWo/laeNsFGl//ayfwxQbIpvHVyHwxU6bRfGN46XzvBoYWVpoauR5QY+JrE7R1fCtoMt9lvGkIne/tZYl8VQrf0Z6qf/ekT1Ifgi8kDHiN8vWGI1thW4qXr044w6kHZmG0m8YpbBargdXYTL6kOtIo35sIWaGvzcJXjUlkjO9tQvUp6o3slyEbRG3u+SGN1C+Ezjd83EQLv4Wif0epfLWYXY1/kt18vvfGJXYq38D0srUwLozvKOIyEE/e315wwvudLe+fFAxHPzee7ygOmMIXOxZM4WtHpNI/jWWF6rLvP4COAaZ9UqP5+nejTeF7DJkAeipfK4qEeArD17/YB4eNBZsUzWimfxFr/RjlG3Em7BS+uCtI5wuCgbE2yVk7UVp6NNA/tgDpexL5hnbFY5yvqpP7l9H43h22I8lZsx6Gry+Vdjrf4GurGN+RpdP671H5jiJvwD7p/DB8/Ri5nc43dqzrdMv1BOH1ZYvMl6A0IlPCNcJ06cfg629cpzhfHRdBrJcAnh86jWj5IUCAHlbYOF90NOtB+Po36pLCV4+fuybztff0/CaJbzhzEuOLfVLT85vk/Fucb2tkk/nC2AFBEt/o5ZeBEWwTlLX9IHwdTUjOH+skE/8U5/txpM5XSOLrGmknsia67afN5Gu5cz5Oof+PomND/PkiqDbkFD937aNGjdOOtKku2r1Bl7v2hMs7WM/+J6HhI/EDyP/k+di9uCvt832SrD+T9X2Sr+Qr+Uq+kq/kK/lKvpKv5Cv5Sr6Sr+Qr+Uq+kq/kK/lKvpKv5Cv5Sr6Sr+Qr+Uq+kq/kK/lKvpKv5Cv5Sr6Sr+Trr//8/CfWf7ig/A8yGp5HruwI3wAAAABJRU5ErkJggg==';
var I2={chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',doc:'M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6',tpl:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
 refresh:'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',copy:'M9 9h11v11H9zM5 15H4V4h11v1',upload:'M12 16V4M8 8l4-4 4 4M4 16v4h16v-4',download:'M12 4v12M8 12l4 4 4-4M4 16v4h16v-4',
 trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',gift:'M4 8h16v4H4zM5 12h14v9H5zM12 8v13M12 8S11 4 8.5 4a2 2 0 0 0 0 4M12 8s1-4 3.5-4a2 2 0 0 1 0 4',
 fuel:'M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3',drop:'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z',
 road:'M4 21L9 3M20 21L15 3M12 6v2M12 11v2M12 16v2',receipt:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',clip:'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',
 person:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0',note:'M4 4h16v16H4zM8 9h8M8 13h8M8 17h5',pdf:'M14 3H6v18h12V7zM14 3v4h4M12 11v6M9 14l3 3 3-3',
 table:'M3 5h18v14H3zM3 10h18M3 15h18M9 5v14',reset:'M3 12a9 9 0 1 0 3-6.7M3 4v5h5',save:'M12 3v12M8 11l4 4 4-4M4 17v3h16v-3',coins:'M12 3a8 8 0 1 0 0 18 8 8 0 0 0 0-18M15 9.5a3.5 3.5 0 1 0 0 5M8 11h5M8 13h5',
 truck:'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M3 21v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 1 0 0-6M21 21v-1a5 5 0 0 0-4-4.9',mic:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6',
 thumbup:'M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 16.8 20H7',thumbdown:'M7 13V4H4v9zM7 13l4 8a2 2 0 0 0 2-2v-4h5a2 2 0 0 0 2-2.3l-1.2-7A2 2 0 0 0 16.8 4H7',
 pin:'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',star:'M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z',
 phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3'};
function emptyBox(ic,t,x,lab,act,hide){return '<div class="empty"'+(hide?' data-hide="'+hide+'"':'')+'><span class="emic">'+i2(ic)+'</span><b class="emt">'+t+'</b>'+(x?'<p class="emx">'+x+'</p>':'')+(lab?'<button type="button" class="primary emb" '+(act.charAt(0)==='#'?'data-eact="'+act+'"':'data-open="'+act+'"')+'>'+lab+'</button>':'')+'</div>';}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-eact]');if(!b)return;var t=document.querySelector(b.dataset.eact);if(!t)return;if(t.tagName==='INPUT'){t.scrollIntoView({block:'center',behavior:'smooth'});t.focus();}else t.click();});
function i2(n){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+I2[n]+'"/></svg>';}
var KEY='roadbook-v2',MKEY='roadbook-maps-v1',PKEY='roadbook-prefs';
var VAL='https://valhalla1.openstreetmap.de/route',OSRM='https://router.project-osrm.org/route/v1/driving/',NOM='https://nominatim.openstreetmap.org/search';
var OSMORG='https://tile.openstreetmap.org/',OSMDE='https://tile.openstreetmap.de/',LOCALFILE=location.protocol==='file:';
var TS={osm:{max:19,u:LOCALFILE?[OSMDE,OSMORG]:[OSMORG,OSMDE],a:'© OpenStreetMap-Mitwirkende'},
 osmde:{max:19,u:[OSMDE,OSMORG],a:'© OpenStreetMap-Mitwirkende'}};
var SX=[['j','Jungen'],['m','Mädchen'],['u','Unisex']],AG=[['k','Kindergarten 5–7'],['g','Grundschule 7–10'],['t','Teenager 10–15']];
var FZ=[['pkw','Pkw'],['lkw','Lkw'],['bus','Reisebus']];
var VT={pause:'Pause / Fahrerwechsel',tanken:'Tankstopp',halt:'Zwischenhalt',aufenthalt:'Ziel mit Übernachtung',hinweis:'Hinweis / Grenze'};
var OVP='https://overpass-api.de/api/interpreter',PHOTON='https://photon.komoot.io/api/';
var INFOS=[
 {titel:'Packliste – Empfehlung',text:'- warme Kleidung und Wechselkleidung\n- festes Schuhwerk, Mütze und Schal\n- Arbeitshandschuhe für das Tragen der Umkartons\n- Warnweste\n- Schlafsack, Reisekissen, Ohrstöpsel\n- Hygieneartikel und Desinfektionsmittel\n- kleine Reiseapotheke\n- Stirn- oder Taschenlampe\n- Powerbank und Ladekabel\n- dicker Edding und Schreibzeug\n- Ausweis, Führerschein, Kreditkarte, Versichertenkarte\n- kleiner Rucksack für Tagestouren'},
 {titel:'Unterwegs',text:'- Beim Verlassen des Fahrzeugs immer Warnweste tragen.\n- Fotos von Kindern beim Verteilen vorher bei der Einrichtungsleitung erfragen.\n- Bettlern kein Geld geben.\n- Straßenhunde nicht anfassen und nicht füttern.'},
 {titel:'Grenzen und Maut',text:'- Wartezeiten an Grenzen: borderalarm.com/de/kartenansicht\n- Mautboxen (z. B. GO-Box Österreich) vor der Grenze einschalten.'},
 {titel:'Das Wichtigste auf einen Blick',text:'Vor Abfahrt\n- WhatsApp-Gruppe der Tour eingerichtet\n- Mitfahrer über die beiden WPK-Gruppen informiert\n- Beitrag von 150 Euro je Mitfahrer eingesammelt\n- Medizinische Ansprechpartner innerhalb der Tour geklärt\nVor der Rückfahrt\n- Schenkungsurkunden unterschrieben\n- CMR-Frachtbriefe unterschrieben\n- Originale vollständig in den Fahrzeugmappen\nNach Rückkehr\n- Tour- und Fahrzeugmappen zurückgegeben\n- Funkausrüstung vollständig und sortiert zurückgegeben\n- Schneeketten ggf. zurückgegeben\n- Go-Boxen inklusive Taschen zurückgegeben\n- Tankkarten an die Teamleitung übergeben'},
 {titel:'Medizinische Notfälle',text:'Bei einem medizinischen Notfall wendet Euch bitte zunächst an das medizinische Personal auf Eurer Tour.\nIn akuten Notfällen gilt: Notruf 112, rund um die Uhr erreichbar.\nBitte stellt sicher, dass alle Mitfahrer wissen, wer das medizinische Personal innerhalb Eurer Tour ist.'},
 {titel:'Mitfahrerbeitrag und WhatsApp-Gruppen',text:'Bitte sammelt von jedem Mitfahrer den Beitrag in Höhe von 150 Euro ein.\nFalls noch nicht geschehen, eine eigene WhatsApp-Gruppe für die Tour einrichten, um Euch innerhalb des Teams abzustimmen.\nDie Mitfahrer auf die beiden allgemeinen WPK-Gruppen in der Community hinweisen (Beitritt freiwillig):\n- „WPK Mitfahrer-Chat 2026“: Austausch aller Mitfahrer untereinander\n- „Ankündigungs-Chat / Infokanal“: Abfahrtszeiten, Treffpunkte, Gruppenfoto, kurzfristige Hinweise (nur ausgewählte Personen schreiben)'},
 {titel:'Vor Ort im Zielland',text:'Bitte stellt unbedingt sicher, dass vor Ort vollständig unterschrieben werden:\n- die Schenkungsurkunden\n- die CMR-Frachtbriefe\nDie Originalunterlagen wieder mitnehmen, in den jeweiligen Fahrzeugmappen sammeln und nach der Tour vollständig an die Teamleitung übergeben.'},
 {titel:'Rückgabe nach der Tour',text:'Die Lkw-Fahrer bereits vorab informieren, was sie nach der Rückkehr an die Teamleitung übergeben:\n- Tourmappen\n- Fahrzeugmappen\n- Funkausrüstung, vollständig und ordentlich sortiert\n- ggf. Schneeketten\n- Go-Boxen inklusive der dazugehörigen Taschen\n- Tankkarten\nAbrechnung von Ausgaben und Einnahmen: siehe separates Dokument. Belege unterwegs sammeln (im Menü „Abrechnung“ lassen sie sich direkt fotografieren).'}];
/* Kontakte aus der Tourleiter-Infomappe 2026 */
var KLEITUNG=[['Geschäfts- und Konvoileitung','Katja Scholz','+49 162 635 62 72'],['Geschäfts- und Konvoileitung','Nadine Alder','+49 173 463 61 40'],['Konvoileitung','Sebastian Schach','+49 162 251 95 21']];
var KTOUR={'Albanien':[['Stefan Harrichhausen','+49 173 274 74 54'],['Monique Kaßler','+49 174 994 71 23']],
 'Bulgarien':[['Björn Schirmer','+49 173 760 09 74'],['Dascho Wehner','+49 171 267 48 74']],
 'Rumänien Ost':[['Michael Grethe','+49 170 333 08 22'],['Sara Sztemberg','+49 151 588 48 474']],
 'Rumänien West':[['Marcus Bohn','+49 174 152 99 17'],['Roland Veit','+49 151 406 56 690'],['Michel Dicke','+49 175 237 83 25'],['Janine Rößler','+49 160 934 22 902']],
 'Moldawien':[['Christian Brinkkötter','+49 151 651 60 066'],['Christine Kleine-Tebbe','+49 176 821 21 252'],['David Sann','+49 176 630 95 405']]};
/* Fotos der Ansprechpartner von weihnachtspaeckchenkonvoi.de/kontakt */
var KFOTO_URL='https://weihnachtspaeckchenkonvoi.de/media/1920w_1x/',KFOTO={'nadinealder':'wpk-nadine-alder-150x150.png','sebastianschach':'wpk-sebastian-schach-150x150.jpg','conchitaahrens':'wpk-conchita-ahrens-150x150.jpeg','dagmarjungzulauf':'wpk-dagmar-jung-zulauf-150x150.jpg','tessaseier':'wpk-tessa-seier-150x150.jpeg','stephanieweber':'wpk-stephanie-weber-150x150.jpg','sabinebender':'wpk-sabine-bender-150x150.png','anneberthold':'wpk-anne-berthold-150x150.jpg','stefaniebrueder':'wpk-stefanie-brueder-150x150.jpg','michaelgrethe':'wpk-michael-grethe-150x150.png','meikegsell':'wpk-maike-gsell-150x150.png','ellenmadau':'wpk-ellen-madau-150x150.jpg','susannepfaff':'wpk-susanne-pfaff-150x150.png','evabuehler':'wpk-eva-buehler-150x150.png','sophiegaertner':'wpk-sophie-gaertner-150x150.jpg','kristinahofmann':'wpk-kristina-hofmann-150x150.png','steffenhofmann':'wpk-steffen-hofmann-150x150.png','annathobaben':'wpk-anna-thobaben-150x150.png','stefanharrichhausen':'wpk-stefan-harrichhausen-150x150.jpg','moniquekassler':'wpk-monique-kassler-150x150.jpg','bjoernschirmer':'wpk-bjoern-schirmer-150x150.png','daschowehner':'wpk-dascho-wehner-150x150.png','sarasztemberg':'wpk-sara-sztemberg-150x150.jpg','marcusbohn':'wpk-markus-bohn-150x150.png','micheldicke':'wpk-michel-dicke-150x150.png','janineroessler':'wpk-janine-roessler-150x150.jpeg','rolandveit':'wpk-roland-veit-150x150.png','christianbrinkkoetter':'wpk-christian-brinkkoetter-150x150.jpg','christinekleinetebbe':'wpk-christine-kleine-tebbe-150x150.png','davidsann':'wpk-david-sann-150x150.jpg','christopherjoehren':'wpk-christopher-joehren-150x150.jpg','katjascholz':'2026_katja_scholz.png'};
function kNorm(n){return String(n||'').toLowerCase().replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');}
function kPhoto(n){var f=KFOTO[kNorm(n)];return f?KFOTO_URL+f:'';}
function kPreset(){var r=regionOf(),out=(KTOUR[r]||[]).map(function(x){return{rolle:'Ansprechpartner Tour '+r,name:x[0],tel:x[1]};});
 return out.concat(KLEITUNG.map(function(x){return{rolle:x[0],name:x[1],tel:x[2]};})).concat([{rolle:'Notruf (rund um die Uhr)',name:'Europaweiter Notruf',tel:'112'}]);}
function kIsPreset(k){var n=(k.name||'').trim().toLowerCase();if(k.tel==='112'||/^Ansprechpartner Tour /.test(k.rolle||''))return true;
 if(KLEITUNG.some(function(x){return x[1].toLowerCase()===n;}))return true;return Object.keys(KTOUR).some(function(r){return KTOUR[r].some(function(x){return x[0].toLowerCase()===n;});});}
function kSync(){var manual=S.kontakte.filter(function(k){return (k.rolle||k.name||k.tel)&&!kIsPreset(k);});S.kontakte=kPreset().concat(manual);}
function rid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function D0(){return{aufgaben:[],zeitbuch:{},umladen:[],check:{lists:null,done:{}},archiv:[],bericht:B0(),beitragStd:'',beitr:{},beitrExtra:[],beitrList:[],name:'',region:'',tour:'',ohneFz:[],mf:null,cover:'',date:'',time:'',speed:'',maxh:'',dwell:'',fahrer:'',pkw:'',lkw:'',bus:'',
 truck:{weight:'',height:'',width:'',length:''},
 start:{name:'',lat:null,lon:null},vias:[],ziel:{name:'',lat:null,lon:null},
 legKm:[0],route:null,teamRoutes:{},fz:{pkw:[],lkw:[],bus:[]},teams:[],kontakte:[{rolle:'',name:'',tel:''}],
 infos:[],centres:[],bestand:{},abgaben:[],tank:{},unterkuenfte:[],maut:{},rueck:R0()};}
function R0(){return{start:{name:'',lat:null,lon:null},vias:[],ziel:{name:'',lat:null,lon:null},legKm:[0],route:null,date:'',time:'',startOwn:false,zielOwn:false,teams:[],teamRoutes:{}};}
var DEF={speed:70,dwell:30,time:'06:00'};
/* Regionen für Deckblatt: Flaggenfarben, Himmel, Landschaftsebenen (hinten -> vorne) */
var REGIONS={
 'Albanien':{flag:['#E41E20','#111111'],sky:['#16213f','#7c4f74','#f0b48a'],land:['#5a4a6a','#433652','#2e2538','#1e1824'],terr:'alpen',extra:'meer'},
 'Bulgarien':{flag:['#FFFFFF','#00966E','#D62612'],sky:['#142a45','#4f7fa8','#e9d6bb'],land:['#6b8a9a','#456f68','#2f5649','#1e3c31'],terr:'berge',extra:'rosen'},
 'Moldawien':{flag:['#0046AE','#FFD200','#CC092F'],sky:['#221d48','#7a5288','#f2b47c'],land:['#7d6c8a','#5d6b4a','#4a5d38','#344522'],terr:'huegel',extra:'reben'},
 'Rumänien Ost':{flag:['#002B7F','#FCD116','#CE1126'],sky:['#13264a','#52749c','#f1c794'],land:['#728294','#4e6852','#3c5841','#2b4330'],terr:'flach',extra:'fluss'},
 'Rumänien West':{flag:['#002B7F','#FCD116','#CE1126'],sky:['#111f3a','#46648c','#d9c3ab'],land:['#5f7189','#3f5c57','#2d4b41','#1d342b'],terr:'berge',extra:'wald'}
};
var REG_NEUTRAL={flag:['#1e5c4a','#c8a24a'],sky:['#14283a','#4f7590','#d8dde0'],land:['#6f8590','#46645a','#304b42','#21362f'],terr:'huegel',extra:''};
function regionOf(){return REGIONS[S.region]?S.region:'';}
/* Tour-Auswahl: eine Tour, alle Touren ('*') oder mehrere Touren ('*' mit S.tourSel) */
function tourSelL(){return S.tour==='*'&&Array.isArray(S.tourSel)&&S.tourSel.length?S.tourSel:null;}
function tourIn(t){if(!S.tour)return true;if(S.tour!=='*')return t===S.tour;var L=tourSelL();return !L||L.indexOf(t)>=0;}
// Keep historic identifiers unchanged in storage and filter values.
function tourDisplay(t){return String(t??'').replaceAll('Alba Ilulia - Deva','Alba Iulia - Deva');}
function tourTxt(){var L=tourSelL();return S.tour&&S.tour!=='*'?tourDisplay(S.tour):L?L.map(tourDisplay).join(', '):'';}
function tourLabel(){var r=regionOf(),y=String(S.date||'').slice(0,4),t=tourTxt();return r?r+(t?' – '+t:'')+(y?' '+y:''):(S.name||'');}
function regionSub(){var r=regionOf(),t=tourTxt();return r?r+(t?' – '+t:''):(S.name||'');}
function dwellDef(){return S.dwell===''||S.dwell==null?DEF.dwell:num(S.dwell);}
var SECT={konvoi:['name','region','tour','tourSel','date','time','speed','maxh','dwell','fahrer','pkw','lkw','bus','truck','kontakte','infos'],strecke:['start','vias','ziel','legKm','maut'],route:['route','teamRoutes'],fahrzeuge:['ohneFz','fz','teams'],bestand:['bestand','paletten','centres'],unterkunft:['unterkuenfte'],titelbild:['cover'],mitfahrer:['mf'],beitraege:['beitragStd','beitr','beitrExtra','beitrList'],rueck:['rueck'],bericht:['bericht']};
var S,M={},P={tiles:'osm'},netBlocked=false,mapsFailed=false,busy=false;
function $(i){return document.getElementById(i);}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function num(v){var n=parseFloat(v);return isNaN(n)?0:n;}
function sumObj(o){var n=0;for(var k in o)n+=num(o[k]);return n;}
function clone(o){return o==null?o:JSON.parse(JSON.stringify(o));}
function normalize(){if(!Array.isArray(S.centres))S.centres=[];
 /* alte Mitfahrerliste (Excel 2026) verwerfen; neue Listen kommen per CSV-Import */
 if(S.mf&&!S.mf.csv)S.mf=null;
 if(mfExpired()){mfWipe();setTimeout(function(){touch('mitfahrer','fahrzeuge','beitraege');toast('Die Mitfahrerliste des Vorjahres wurde automatisch gelöscht.');},800);}
 mfEnsureRegions();
 if(!S.vias)S.vias=[];if(!S.abgaben)S.abgaben=[];if(!S.bestand)S.bestand={};S.teams=[];S.teamRoutes={};
 if(!S.kontakte||!S.kontakte.length)S.kontakte=[{rolle:'',name:'',tel:''}];
 if(!S.infos)S.infos=[];if(!S.paletten||typeof S.paletten!=='object')S.paletten={};if(!S.tank||typeof S.tank!=='object')S.tank={};if(!Array.isArray(S.unterkuenfte))S.unterkuenfte=[];S.unterkuenfte.forEach(function(u){u.teams=[];if(!u.zimmer)u.zimmer=[];if(!u.teams)u.teams=[];});if(!S.fz)S.fz={pkw:[],lkw:[],bus:[]};if(!S.legKm)S.legKm=[0];
 S.vias.forEach(function(v){if(!v.type)v.type=v.wechsel?'pause':'halt';if(v.id==null)v.id=rid();v.id=String(v.id);});
 S.abgaben.forEach(function(a){a.id=String(a.id);if(!a.pk)a.pk={};});
 S.infos.forEach(function(x){if(!x.id)x.id=rid();});
 FZ.forEach(function(t){(S.fz[t[0]]=S.fz[t[0]]||[]).forEach(function(o){if(o&&o.note&&!o.crew){o.crew=o.note;delete o.note;}});});
 if(S.region==null){S.region='';var nn=String(S.name||'').toLowerCase();Object.keys(REGIONS).forEach(function(r){if(!S.region&&nn.indexOf(r.toLowerCase())===0)S.region=r;});}if(S.cover==null)S.cover='';if(S.tour==null)S.tour='';if(!Array.isArray(S.ohneFz))S.ohneFz=[];if(!S.beitr||typeof S.beitr!=='object')S.beitr={};if(!Array.isArray(S.beitrExtra))S.beitrExtra=[];if(!Array.isArray(S.beitrList)){S.beitrList=S.beitrExtra.map(function(x){var o=S.beitr[bKey(x.n)]||{};return{id:rid(),n:x.n,s:x.s||'',b:o.b!=null?o.b:'',paid:!!o.paid,d:o.d||'',note:o.note||''};});}if(S.beitragStd==null)S.beitragStd='';
 if(!S.start)S.start={name:'',lat:null,lon:null};if(!S.ziel)S.ziel={name:'',lat:null,lon:null};
 if(!S.rueck||typeof S.rueck!=='object')S.rueck=R0();var RR=S.rueck,r0=R0();for(var rk in r0)if(RR[rk]==null)RR[rk]=r0[rk];if(!Array.isArray(RR.vias))RR.vias=[];RR.teams=[];RR.teamRoutes={};
 RR.vias.forEach(function(v){if(!v.type)v.type='halt';if(v.id==null)v.id=rid();v.id=String(v.id);});
 brNorm();
}
function mergeInto(d){if(!d||typeof d!=='object')return;for(var k in d){if(k==='truck')S.truck=Object.assign({},S.truck,d.truck);else if(k==='fz')S.fz=Object.assign({pkw:[],lkw:[],bus:[]},d.fz);else if(k!=='plan'&&k!=='planSig'&&k!=='tiles')S[k]=d[k];}normalize();}
S=D0();
try{var raw=localStorage.getItem(KEY);if(raw)mergeInto(JSON.parse(raw));}catch(e){}
try{var rm=localStorage.getItem(MKEY);if(rm)M=JSON.parse(rm)||{};}catch(e){M={};}
try{var rp=localStorage.getItem(PKEY);if(rp)P=Object.assign(P,JSON.parse(rp));}catch(e){}
normalize();
function savePrefs(){try{localStorage.setItem(PKEY,JSON.stringify(P));}catch(e){}}


/* Lange Listen gleich eingeklappt zeichnen, damit beim Öffnen nur die Kopfzeilen gesetzt werden */
function clPre(k){return ' cl'+(typeof CLOPEN==='object'&&CLOPEN&&CLOPEN[k]?' op':'');}
/* Bildfehler und Markieren ohne Inline-Handler, damit die Sicherheitsrichtlinie keine eingeschleusten Skripte zulassen muss */
document.addEventListener('error',function(e){var t=e.target;if(!t||t.tagName!=='IMG'||!t.dataset||!t.dataset.imgfail)return;var p=t.parentNode;if(t.dataset.imgfail==='parent'){if(p)p.remove();}else{if(p)p.classList.remove('kph');t.remove();}},true);
document.addEventListener('focusin',function(e){var t=e.target;if(t&&t.id==='ilink'&&t.select)t.select();});
/* Offline availability is checked against committed IndexedDB transactions.
   A RAM fallback allows emergency viewing but never qualifies as a saved file. */
const deviceFiles=new Map(),sectionReads=new Map();
let deviceRun=null,deviceTimer,deviceResult=null,deviceFailed=false,deviceLast=0,deviceReadErrors=new Set();
function mobileScope(){return JSON.stringify([C.konvoi?.id,C.role,C.owner,AS.sid,new Date().getFullYear()])}
function deviceManifest(){
 const all=[];
 if(!C.konvoi||C.role!=='helfer')for(const b of ab.belege||[])all.push({bill:true,meta:b});
 for(const a of S.abgaben||[])for(const f of a.fotos||[])all.push({bill:false,meta:f});
 return all;
}
function deviceSignature(){return JSON.stringify([mobileScope(),deviceManifest().map(({bill,meta:m})=>[bill,m.id,m.size,m.sha256,m.up])])}
function deviceQueue(){
 clearTimeout(deviceTimer);
 deviceTimer=setTimeout(()=>verifyDevice(false).catch(()=>{deviceFailed=true}),300);
}
function deviceSummary(){
 if(deviceFailed)return 'Gerätespeicher prüfen';
 if(deviceRun)return 'Dateien werden geprüft';
 if(!deviceResult||deviceResult.signature!==deviceSignature())return 'Offline-Check offen';
 return deviceResult.missing?deviceResult.missing+' Dateien fehlen':deviceResult.total+' Dateien lokal';
}
async function deviceBytesOK(meta,o){
 if(!o?.data?.byteLength||meta.size&&+meta.size!==o.data.byteLength)return false;
 if(!meta.sha256)return true;
 const dig=await crypto.subtle.digest('SHA-256',o.data);
 return Array.from(new Uint8Array(dig),b=>b.toString(16).padStart(2,'0')).join('')===meta.sha256;
}
async function localAttachment(bill,id){
 return (bill?bTx:fTx)('readonly',s=>s.get(id));
}
function fetchAttachment(bill,id){
 const scope=mobileScope(),client=C.client,session=C.konvoi,secret=bill?AS.key:C.key;
 if(!session||!client||!secret||C.offlineSid||navigator.onLine===false||bill&&(!AS.on||C.role==='helfer'))return Promise.resolve(null);
 const meta=deviceManifest().find(x=>x.bill===bill&&x.meta.id===id)?.meta;
 if(!meta?.up)return Promise.resolve(null);
 const key=JSON.stringify([scope,bill,id]);
 if(deviceFiles.has(key))return deviceFiles.get(key);
 const current=()=>session===C.konvoi&&scope===mobileScope()&&deviceManifest().some(x=>x.bill===bill&&x.meta===meta);
 const job=(async()=>{
  let n=1,parts=[],length=0;
  for(let i=0;i<n;i++){
   if(!current())return null;
   const reply=await client.rpc('mappe_datei_laden',dbArgs({p_id:id,p_teil:i})),row=reply.data?.[0];
   if(reply.error||!row||!Number.isInteger(row.anzahl)||row.anzahl<1||row.anzahl>40||i&&row.anzahl!==n)return null;
   n=row.anzahl;const part=b64u8(row.daten);length+=part.length;parts.push(part);
  }
  const bytes=new Uint8Array(length);let off=0;
  for(const part of parts){bytes.set(part,off);off+=part.length}
  parts=null;
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12)},secret,bytes.subarray(12));
  const o={id,data,mime:meta.type==='pdf'?'application/pdf':meta.mime||'image/jpeg'};
  if(!await deviceBytesOK(meta,o)||!current())return null;
  await (bill?bPut:fPut)(o);
  return o;
 })().finally(()=>deviceFiles.delete(key));
 deviceFiles.set(key,job);return job;
}
async function uploadAttachment(id,enc){
 const session=C.konvoi,n=Math.ceil(enc.length/FCH);
 if(!session||!C.client||C.offlineSid||n<1||n>40)return false;
 for(let i=0;i<n;i++){
  if(session!==C.konvoi)return false;
  const r=await C.client.rpc('mappe_datei_speichern',dbArgs({p_id:id,p_teil:i,p_anzahl:n,p_daten:u8b64(enc.subarray(i*FCH,(i+1)*FCH))}));
  if(r.error)throw r.error;
 }
 return session===C.konvoi;
}
async function verifyDevice(force=true){
 if(deviceRun){await deviceRun;if(!force&&deviceResult?.signature===deviceSignature())return deviceResult}
 if(deviceRun)return deviceRun;
 if(!force&&deviceResult?.signature===deviceSignature()&&!deviceResult.missing&&Date.now()-deviceResult.time<90000)return deviceResult;
 deviceFailed=false;
 deviceRun=(async()=>{
  const signature=deviceSignature(),files=deviceManifest(),result={signature,total:files.length,receipts:0,photos:0,bytes:0,missing:0,notUploaded:0,time:0};
  const session=C.konvoi;for(const {bill,meta} of files){
   if(session!==C.konvoi)break;
   if(!meta.up&&C.konvoi)result.notUploaded++;
   try{
    let o=await localAttachment(bill,meta.id);
    if(!await deviceBytesOK(meta,o)){
     const ram=(bill?BMEM:FMEM)[meta.id];
     if(signature!==deviceSignature())break;
     if(await deviceBytesOK(meta,ram))await (bill?bPut:fPut)(ram);
     else if(meta.up)await fetchAttachment(bill,meta.id);
     o=await localAttachment(bill,meta.id);
     if(!await deviceBytesOK(meta,o))throw Error('missing');
    }
    result.bytes+=o.data.byteLength;result[bill?'receipts':'photos']++;
   }catch{result.missing++}
  }
  if(signature!==deviceSignature()){deviceQueue();result.missing=files.length+1;result.changed=true;return result}
  result.time=Date.now();deviceResult=result;return result;
 })();
 try{return await deviceRun}finally{deviceRun=null}
}
function deviceSaved(){
 try{
  const raw=JSON.parse(localStorage.getItem(C.konvoi&&!C.owner?guestKey():KEY)||'null');
  if(!raw||storageIssues.size||C.konvoi&&readStore()?.sid!==C.konvoi.id)return false;
  const current={...S};if(C.konvoi&&!C.owner)delete current.mf;
  return JSON.stringify(raw)===JSON.stringify(current);
 }catch{return false}
}
function billSaved(){
 if(C.konvoi&&C.role==='helfer')return true;
 try{
  const saved=JSON.parse(localStorage.getItem(akey())||'null');
  const current={...ab};delete current._pending;
  if(!saved)return !ab.rows.length&&!ab.belege.length&&!ab.name&&!ab.iban&&!ab.vorschuss&&!ab.fn.length;
  delete saved._pending;
  return JSON.stringify(saved)===JSON.stringify(current);
 }catch{return false}
}
async function shellCheck(){
 const missing=[];
 try{
  const cache=await caches.open(DEVICE_CACHE);
  for(const file of DEVICE_CORE){const hit=await cache.match(file);if(!hit?.ok)missing.push(file)}
 }catch{return DEVICE_CORE.slice()}
 return missing;
}
async function deviceSynchronize(){
 if(!C.konvoi||navigator.onLine===false)return verifyDevice();
 if(C.offlineSid)await reconnectMappe();
 if(C.konvoi&&!C.offlineSid){
  await fotoSync();await flush();
  if(AS.on&&C.role!=='helfer')await abFlush();
  await resync();
 }
 return verifyDevice();
}
function attachmentThumb(im){return cvDraw(im,144).toDataURL('image/jpeg',.63)}

function noteComparison(){deviceLast=Date.now();C.readFailed=false;saveCache();deviceQueue()}
function qrLater(text,px){
 if(window.RBQR)return rbQrSvg(text,px);
 const id='qr-'+rid();
 setTimeout(()=>{
  const el=$(id);if(!el)return;
  const show=async()=>{try{await needLib('qr');if(el.isConnected)el.outerHTML=rbQrSvg(text,px)}catch{el.textContent='QR-Code nicht verfügbar'}};
  if(typeof IntersectionObserver==='undefined'){show();return}
  const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();show()}});
  io.observe(el);
 },0);
 return '<span id="'+id+'">QR-Code laden …</span>';
}

async function showSavedReceipt(id){
 if(C.konvoi&&C.role==='helfer')return;
 const meta=ab.belege.find(b=>b.id===id),context=mobileScope();
 if(!meta)return;
 const o=await bGet(id);
 if(context!==mobileScope()||!ab.belege.includes(meta))return;
 if(!await deviceBytesOK(meta,o)){toast('Beleg nicht vollständig gespeichert. Online den Systemcheck öffnen und abgleichen.');deviceQueue();return}
 const mime=meta.type==='pdf'?'application/pdf':(['image/jpeg','image/webp','image/png'].includes(o.mime)?o.mime:'image/jpeg');
 const url=URL.createObjectURL(new Blob([o.data],{type:mime})),d=document.createElement('dialog');
 d.id='localReceipt';d.style.cssText='width:min(94vw,850px);max-height:92dvh;border:0;border-radius:14px;margin:auto;padding:14px;overflow:auto';
 d.innerHTML='<div class="row"><button type="button">Schließen</button><a target="_blank" rel="noopener">Öffnen</a><a>Speichern</a></div><p style="overflow-wrap:anywhere"></p>';
 d.querySelector('p').textContent=meta.name||'Beleg';
 const links=d.querySelectorAll('a');for(const link of links)link.href=url;
 links[1].download=meta.name||'Beleg';
 const el=document.createElement(meta.type==='pdf'?'iframe':'img');el.src=url;el.title='Belegvorschau';el.style.cssText='width:100%;border:0;'+(meta.type==='pdf'?'height:67dvh':'height:auto');
 d.append(el);document.body.append(d);
 d.onclose=()=>{d.remove();URL.revokeObjectURL(url)};
 d.querySelector('button').onclick=()=>d.close();d.showModal();
}
/* ---------- Gemeinsame Nutzung per Einladungslink (Supabase, Ende-zu-Ende verschlüsselt) ---------- */
var CFG=window.ROADBOOK_CONFIG||{};
if(CFG.supabaseUrl)CFG.supabaseUrl=String(CFG.supabaseUrl).trim().replace(/\/+(rest|auth)\/v1\/?.*$/,'').replace(/\/+$/,'');
if(window.__CFG_ERR)setTimeout(function(){toast('Die Datei config.js enthält einen Fehler („'+window.__CFG_ERR+'“). Einladungen funktionieren deshalb nicht, gespeichert wird nur in diesem Browser. Bitte config.js prüfen (z. B. fehlendes Komma).');},800);
var MYNAME='';try{MYNAME=localStorage.getItem('roadbook-name')||'';}catch(e){}
var MAPKEY='roadbook-mappe';
var C={on:false,client:null,user:null,role:'planer',konvoi:null,owner:false,code:'',tok:'',key:null,ver:{},dirty:{},timer:null,chan:null,state:'',lastSave:null,members:{}};
function guestKey(){return KEY+'-gast-'+(C.konvoi?C.konvoi.id:'');}
var storageIssues=new Set();
function localResult(area,ok){
 if(ok)storageIssues.delete(area);else storageIssues.add(area);
 var el=$('storageAlert');
 if(!el&&storageIssues.size){el=document.createElement('div');el.id='storageAlert';el.setAttribute('role','alert');
 el.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#84251b;color:white;padding:8px 12px;font:600 14px system-ui;pointer-events:none';document.body.appendChild(el);}
 if(el){el.hidden=!storageIssues.size;el.textContent=Array.from(storageIssues).join(', ')+' lokal nicht gesichert. Seite offen lassen und Browserspeicher prüfen.';}
 return ok;
}
var mapsDropped=false;
function saveLocal(){var w=function(){if(C.konvoi&&!C.owner){var o={};for(var k in S)if(k!=='mf')o[k]=S[k];localStorage.setItem(guestKey(),JSON.stringify(o));}else localStorage.setItem(KEY,JSON.stringify(S));};try{w();return localResult('Planung',true);}catch(e){var n=0;try{for(var i=localStorage.length-1;i>=0;i--){var k=localStorage.key(i);if(k&&(k.indexOf(MKEY)===0||k.indexOf('rb-c-')===0)){n++;localStorage.removeItem(k);}}}catch(x){}if(n){mapsDropped=true;try{w();toast('Der Gerätespeicher war voll. Offline-Kartenbilder und Kopien geteilter Roadbooks wurden entfernt, deine Planung ist gesichert. Beides lädt die App online neu.');return localResult('Planung',true);}catch(e2){}}return localResult('Planung',false);}}
function canEdit(sec){if(C.konvoi&&sec==='mitfahrer')return false;if(C.konvoi&&C.role==='helfer'&&!/^abgabe:/.test(sec))return false;return true;}
function cacheKey(){return 'roadbook-cache-'+(C.konvoi?C.konvoi.id:'');}
function saveCache(){if(!C.konvoi)return;var d={ver:C.ver,compared:typeof deviceLast==='number'?deviceLast:0,year:new Date().getFullYear(),dirty:{}};Array.from(new Set(Object.keys(C.dirty).concat(Array.from(sendingSections||[])))).forEach(function(sec){d.dirty[sec]=pack(sec);});try{if(Object.keys(d.dirty).length||Object.keys(d.ver).length)localStorage.setItem(cacheKey(),JSON.stringify(d));else localStorage.removeItem(cacheKey());return localResult('Abgleich',true);}catch(e){return localResult('Abgleich',false);}}
function touch(){var secs=[].slice.call(arguments);saveLocal();if(!C.konvoi)return;secs.forEach(function(s){if(canEdit(s))C.dirty[s]=1;});saveCache();clearTimeout(C.timer);C.timer=setTimeout(flush,900);setSync('busy','Ungespeicherte Änderungen');}
function pack(sec){if(/^tank:/.test(sec)){var tk=S.tank[sec.slice(5)];return tk?clone(tk):null;}if(/^abgabe:/.test(sec)){var id=sec.slice(7);return clone(S.abgaben.find(function(a){return a.id===id;})||null);}var o={};SECT[sec].forEach(function(k){o[k]=S[k];});return clone(o);}
function unpack(sec,obj){
 if(/^tank:/.test(sec)){var vk=sec.slice(5);if(obj)S.tank[vk]=obj;else delete S.tank[vk];return;}
 if(/^abgabe:/.test(sec)){var id=sec.slice(7),i=S.abgaben.findIndex(function(a){return a.id===id;});if(!obj){if(i>=0)S.abgaben.splice(i,1);return;}obj.id=id;if(i>=0)S.abgaben[i]=obj;else S.abgaben.push(obj);normalize();return;}
 if(!SECT[sec]||!obj||sec==='mitfahrer')return;SECT[sec].forEach(function(k){if(k in obj)S[k]=obj[k];});normalize();
}
function setSync(kind,text){
 if(kind==='ok'&&C.konvoi&&(Object.keys(C.dirty).length||sendingSections.size)){kind='busy';text='Noch nicht alle Änderungen synchronisiert';}
 var el=$('syncstate');if(!el)return;C.state=kind;el.innerHTML='<span class="dot '+(kind==='ok'?'on':kind==='busy'?'busy':kind==='off'?'off':'')+'"></span>'+esc(text);}
function meTag(){return MYNAME||'';}
function syncLabel(){return C.owner?'Abgleich aktiv':(C.role==='helfer'?'Päckchen-Zugang':'Gemeinsame Planung')+(MYNAME?' · '+MYNAME:'');}
function localLabel(){return 'Nur hier gespeichert';}
/* Datenbank-Zugriff (nur über Funktionen, nur mit Zugangs-Token aus dem Link) */
function dbArgs(o){o.p_sid=C.konvoi.id;o.p_tok=C.tok;if(C.plan)o.p_plan=C.plan;return o;}
async function dbSave(sec,body,ver){var r=await C.client.rpc('mappe_speichern',dbArgs({p_bereich:sec,p_inhalt:body,p_version:ver||0}));if(r.error)throw r.error;bcast(sec,r.data);return r.data;}
function dbRows(sec){
 const map=C.konvoi,key=JSON.stringify([mobileScope(),sec]);
 if(sectionReads.has(key))return sectionReads.get(key);
 const pending=(async()=>{
  const r=await C.client.rpc('mappe_laden',dbArgs(sec?{p_bereich:sec}:{}));
  if(map!==C.konvoi)throw Error('Mappe gewechselt');
  if(r.error)throw r.error;return r.data||[];
 })().finally(()=>sectionReads.delete(key));
 if(sec)sectionReads.set(key,pending);
 return pending;
}
async function encObj(obj){return obj==null?null:await abEnc(obj,C.key);}
async function decRow(row){if(!row)return null;deviceReadErrors.delete(row.bereich);if(!row.inhalt)return {bereich:row.bereich,version:row.version,inhalt:null};try{const data=await abDec(row.inhalt,C.key),by=data?._rbBy;if(by!==undefined)delete data._rbBy;return {bereich:row.bereich,version:row.version,inhalt:data,by};}catch(e){deviceReadErrors.add(row.bereich);throw Error('Daten nicht lesbar');}}
function bcast(sec,ver){if(C.chan&&C.subOk){try{C.chan.send({type:'broadcast',event:'chg',payload:{b:sec,v:ver}});}catch(e){}}}
var flushing=false,forceFill=false,sendingSections=new Set(),choiceQueue=Promise.resolve();
function chooseRevision(label,local,remote){
 function ask(){return new Promise(function(resolve){
  var dialog=document.createElement('dialog');
  dialog.style.cssText='width:min(560px,92vw);max-height:85dvh;border:0;border-radius:16px;padding:20px;box-sizing:border-box;overflow:auto';
  dialog.innerHTML='<h2>Gleichzeitige Änderungen</h2><p></p><div></div><button class="primary" type="button" value="local">Meinen Stand speichern</button> <button class="mini" type="button" value="remote">Gemeinsamen Stand übernehmen</button>';
  dialog.querySelector('p').textContent=label+' wurde an zwei Stellen bearbeitet. Die Auswahl ersetzt den gesamten angezeigten Bereich.';
  const diffs=revisionFields(local,remote);if(diffs.length)dialog.querySelector('p').textContent+=' Unterschiede · '+diffs.join(', ')+(diffs.length===30?' …':'');
  [['Auf diesem Gerät',local],['Gemeinsamer Stand',remote]].forEach(function(pair){
    var title=document.createElement('b'),pre=document.createElement('pre');title.textContent=pair[0];
    pre.style.cssText='max-height:20vh;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px';
    pre.textContent=pair[1]==null?'Gelöscht':JSON.stringify(pair[1],null,2);dialog.querySelector('div').append(title,pre);
  });
  dialog.addEventListener('cancel',function(e){e.preventDefault();});
  dialog.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'){dialog.close();dialog.remove();resolve(e.target.value);}});
  document.body.appendChild(dialog);dialog.showModal();
 });}
 var job=choiceQueue.then(ask,ask);choiceQueue=job.catch(function(){});return job;
}
async function resolveEdit(k,billing){
 var sid=C.konvoi.id,session=C.code,store=billing?AS:C;
 function active(){return C.konvoi&&C.konvoi.id===sid&&C.code===session&&(!billing||AS===store);}
 function current(){return billing?clone(abItems()[k]||null):pack(k);}
 store.dirty[k]=1;
 if(!billing)saveCache();
 var raw=(await dbRows(k))[0];
 if(!active())return;
 if(!raw)throw Error('Stand nicht verfügbar');
 var server=raw.inhalt?await abDec(raw.inhalt,billing?AS.key:C.key):null;
 if(!active())return;
 var mine=current(),same=JSON.stringify(mine)===JSON.stringify(server);
 var choice=same?'remote':await chooseRevision(billing?'Abrechnung':secName(k),mine,server);
 if(!active()||JSON.stringify(mine)!==JSON.stringify(current()))return;
 store.ver[k]=raw.version;
 if(choice==='remote'){
   delete store.dirty[k];
   if(billing){abApply(k,server);drawAbrKeep();}
   else{unpack(k,server);saveLocal();forceFill=true;rerender(k);}
 }
 if(billing)abStore();else saveCache();
}

async function flush(){
 if(C.offlineSid||!C.konvoi||!C.client)return;
 if(flushing){clearTimeout(C.timer);C.timer=setTimeout(flush,500);return;}
 var secs=Object.keys(C.dirty);if(!secs.length)return;
 flushing=true;setSync('busy','Speichere …');
 try{
  for(var i=0;i<secs.length;i++){
   var sec=secs[i];if(!C.dirty[sec])continue;delete C.dirty[sec];
   sendingSections.add(sec);var obj=pack(sec),del=/^(abgabe|tank):/.test(sec)&&!obj;
   try{
    if(del&&!C.ver[sec])continue;
    C.ver[sec]=await dbSave(sec,await encObj(obj&&typeof obj==='object'&&!Array.isArray(obj)?{...obj,_rbBy:String(MYNAME||'').slice(0,70)}:obj),C.ver[sec]||0);
   }catch(e){
    var msg=(e&&(e.message||e.details))||'';
    if(/konflikt/i.test(msg)){try{await resolveEdit(sec,false);}catch(err){C.dirty[sec]=1;toast('Konflikt noch offen. Erneuter Abgleich folgt.');clearTimeout(C.timer);C.timer=setTimeout(flush,8000);return;}}
    else if(/mappe_unbekannt|zugang_widerrufen/i.test(msg)){if(/zugang_widerrufen/i.test(msg))C.revoked=true;mappeGone();return;}
    else{C.dirty[sec]=1;saveCache();var net=/fetch|network|timeout|load failed/i.test(msg)||!(e&&e.code);
     setSync('off',net?'Offline – Änderungen bleiben in diesem Browser und werden nachgeholt':'Speichern fehlgeschlagen: '+srvText(msg));
     if(!net&&!C.errShown){C.errShown=true;toast('Speichern in der Datenbank fehlgeschlagen ('+srvText(msg)+'). Deine Eingaben bleiben in diesem Browser erhalten, auch nach dem Neuladen.');}
     clearTimeout(C.timer);C.timer=setTimeout(flush,net?6000:20000);return;}
   }finally{sendingSections.delete(sec);}
  }
  saveCache();if(Object.keys(C.dirty).length){clearTimeout(C.timer);C.timer=setTimeout(flush,500);return;}C.errShown=false;C.lastSave=new Date();setSync('ok',syncLabel()+' · gespeichert '+tfmt.format(C.lastSave));
 }finally{flushing=false;}
}
function srvText(m){m=String(m||'');return /speicher_voll/.test(m)?'der gemeinsame Speicher ist gerade voll':/zu_gross/.test(m)?'der Bereich ist zu groß für den gemeinsamen Speicher':/zu_viele/.test(m)?'zu viele Einträge in kurzer Zeit':m;}
function secName(sec){return {konvoi:'Konvoi und Infos',strecke:'Strecke',route:'Route',fahrzeuge:'Fahrzeuge',bestand:'Ladeliste',unterkunft:'Übernachtungen',titelbild:'Titelbild',mitfahrer:'Mitfahrerliste',beitraege:'Mitfahrerbeiträge'}[sec]||(/^tank:/.test(sec)?'Tankprotokoll':'Abgabe');}
/* toastNext: einmalige Aktion für den nächsten Hinweis, z. B. „Zurück zu Cockpit“ nach dem Speichern */
var toastNext=null;
function toast(t,ttl){var n=document.createElement('div');n.className='note';n.setAttribute('role','status');n.textContent=t;
 if(toastNext){var act=toastNext;toastNext=null;var ab=document.createElement('button');ab.type='button';ab.className='nact';ab.textContent=act.label;ab.onclick=function(){n.remove();act.fn();};n.appendChild(ab);}
 var hide=document.createElement('button');hide.type='button';hide.setAttribute('aria-label','Hinweis schließen');hide.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M6 18L18 6"/></svg>';hide.onclick=()=>n.remove();n.appendChild(hide);
 $('toasts').appendChild(n);setTimeout(function(){n.remove();},typeof ttl==='number'?ttl:10000);}
async function reloadSection(sec){forceFill=true;
 var rows;try{rows=await dbRows(sec);}catch(e){return;}var row=await decRow(rows[0]);
 if(row){unpack(sec,row.inhalt);C.ver[sec]=row.version;}else{unpack(sec,null);delete C.ver[sec];}
 saveLocal();rerender(sec);
}
/* row: entschlüsselt {bereich,version,inhalt} */
function remoteChange(row){
 if(!row)return;var sec=row.bereich;
 if((C.ver[sec]||0)>=row.version)return;
 if(C.dirty[sec]||sendingSections.has(sec))return;
 var eventLabel='aktualisiert';if(typeof pulseChange==='function'&&(SECT[sec]||/^(tank|abgabe):/.test(sec)))eventLabel=pulseChange(sec,pack(sec),row.inhalt);
 unpack(sec,row.inhalt);C.ver[sec]=row.version;saveLocal();saveCache();rerender(sec);deviceQueue();if(typeof pulseEvent==='function')pulseEvent(sec,true,row.by,eventLabel);
 setSync('ok',syncLabel()+' · aktualisiert '+tfmt.format(new Date()));
}
async function onRemote(p){var b=p&&p.b,v=p&&p.v;if(!b||!C.konvoi)return;
 if(/^abr:/.test(b)){if(AS.on&&!AS.dirty[b]&&!AS.sending[b]&&(AS.ver[b]||0)<v)await abReloadKey(b);return;}
 if(b==='mitfahrer'||(C.ver[b]||0)>=v||C.dirty[b])return;
 try{var rows=await dbRows(b);remoteChange(await decRow(rows[0]));}catch(e){}}
var resyncing=false;
async function resync(){if(navigator.onLine===false)return;if(C.offlineSid&&C.konvoi&&C.konvoi.id===C.offlineSid)return reconnectMappe();if(!C.konvoi||!C.client||resyncing)return;resyncing=true;
 try{var r=await C.client.rpc('mappe_versionen',dbArgs({}));if(r.error){C.readFailed=true;if(/mappe_unbekannt|zugang_widerrufen/i.test(r.error.message||'')){if(/zugang_widerrufen/i.test(r.error.message||''))C.revoked=true;mappeGone();}return;}
  var list=r.data||[];for(var i=0;i<list.length;i++){var x=list[i];if(/^abr:/.test(x.bereich)){if(AS.on&&(AS.ver[x.bereich]||0)<x.version&&!AS.dirty[x.bereich]&&!AS.sending[x.bereich])await abReloadKey(x.bereich);}
   else if(x.bereich!=='mitfahrer'&&(C.ver[x.bereich]||0)<x.version&&!C.dirty[x.bereich]){var rows=await dbRows(x.bereich);remoteChange(await decRow(rows[0]));}}
  if(Object.keys(C.dirty).length)await flush();
  if(C.konvoi){
   const behind=list.some(x=>x.bereich!=='mitfahrer'&&(/^abr:/.test(x.bereich)?AS.on&&(AS.ver[x.bereich]||0)<x.version:(C.ver[x.bereich]||0)<x.version));
   if(!behind){noteComparison();if(C.state==='off')setSync('ok',syncLabel())}else C.readFailed=true;
  }
 }catch(e){C.readFailed=true;}finally{resyncing=false;}}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')resync();});
window.addEventListener('online',function(){if(C.konvoi)deviceSynchronize().catch(()=>{C.readFailed=true});});
window.addEventListener('beforeunload',function(e){if(storageIssues.size){e.preventDefault();e.returnValue='';}});
setInterval(function(){if(C.konvoi&&document.visibilityState==='visible'&&(!C.subOk||Date.now()-deviceLast>45000||Object.keys(C.dirty).length))resync();},15000);
window.addEventListener('focus',function(){if(C.konvoi)resync();});
function keepFocus(fn){
 var a=document.activeElement,id=a&&a.id,s=null,e=null;try{if(a&&a.selectionStart!=null){s=a.selectionStart;e=a.selectionEnd;}}catch(x){}
 fn();
 if(id){var b=$(id);if(b&&b!==document.activeElement){b.focus({preventScroll:true});try{if(s!=null)b.setSelectionRange(s,e);}catch(x){}}}
}
function rerender(sec){
 keepFocus(function(){
  if(sec==='konvoi'){drawTourSel();fillFields(forceFill);drawK();drawInfos();drawFz();drawCoverPrev();drawLadeplan();}
  else if(sec==='titelbild'){drawCoverPrev();}
  else if(sec==='mitfahrer'){drawTourSel();drawBeitr();drawMfl();drawFzImp();}
  else if(sec==='beitraege'){drawBeitr(true);}
  else if(sec==='strecke'||sec==='route'){drawStations();drawTeams();}
  else if(sec==='fahrzeuge'){drawFz();drawOhneFz();drawTeams();drawUnterkunft();drawLadeplan();}
  else if(sec==='unterkunft'){drawUnterkunft();}
  else if(sec==='rueck'){drawStations();rkFill();}
  else if(sec==='bericht'){drawBericht();}
  else if(sec==='bestand'){drawBest();drawLadeplan();}
  else if(/^abgabe:/.test(sec)){drawAbg();drawLadeplan();}
  else if(/^tank:/.test(sec)){drawTank();}
  if(APP.pid==='fahrplan'){try{fpDraw();}catch(e){}}
  renderRoadbook();calcPk();
 });
 forceFill=false;
}
var LIBS={receipts:['receipts.js','ReceiptTools'],qr:['qr.js','RBQR'],pdf:['pdf-lib.min.js','PDFLib'],xlsx:['lib/xlsx.full.min.js','XLSX'],zip:['zip.min.js','JSZip']},LIBP={};
function needLib(k){var L=LIBS[k];if(window[L[1]])return Promise.resolve(window[L[1]]);if(!LIBP[k])LIBP[k]=loadScript(L[0]).then(function(){return window[L[1]];},function(e){delete LIBP[k];throw e;});return LIBP[k];}
function loadScript(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=function(){rej(new Error('Skript nicht geladen: '+src));};document.head.appendChild(s);});}
function show(v){['v-auth','v-invite'].forEach(function(k){$(k).hidden=k!==v;});}
/* Schlüssel aus dem Einladungscode: sid (Adresse), Token (Zugang), AES-Schlüssel (Inhalt) – alles nur im Browser */
async function mapKeys(code){var kk=await abKeys(code),h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('roadbook-tok|'+code)));
 return {sid:kk.sid,key:kk.key,tok:Array.prototype.map.call(h,function(b){return ('0'+b.toString(16)).slice(-2);}).join('')};}
function inviteUrl(){return location.origin+location.pathname+'#einladung='+C.code;}
function deviceUrl(){return C.owner&&C.ownerSecret?inviteUrl()+'&g='+encodeURIComponent(C.ownerSecret):(C.plan?inviteUrl()+'&p='+encodeURIComponent(C.plan):inviteUrl());}
function planFromHash(){var m=/[&#]p=([^&]+)/.exec(location.hash||'');try{return m?decodeURIComponent(m[1]):'';}catch(e){return '';}}
async function planFromOwner(o){var h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('roadbook-plan|'+o)));return Array.prototype.map.call(h,function(b){return ('0'+b.toString(16)).slice(-2);}).join('').slice(0,40);}
function ownerFromHash(){var m=/[&#]g=([^&]+)/.exec(location.hash||'');try{return m?decodeURIComponent(m[1]):'';}catch(e){return '';}}
function readStore(){try{return JSON.parse(localStorage.getItem(MAPKEY)||'null');}catch(e){return null;}}
function writeStore(o){try{if(o)localStorage.setItem(MAPKEY,JSON.stringify(o));else localStorage.removeItem(MAPKEY);return localResult('Zugang',true);}catch(e){return localResult('Zugang',false);}}
function codeFromHash(){var m=/einladung=([A-Za-z0-9-]+)/.exec(location.hash||'');return m?abNormCode(m[1]):'';}
function clearHash(){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
async function ensureClient(){if(C.client)return true;if(!CFG.supabaseUrl||!CFG.supabaseAnonKey)return false;
 var libs=['lib/supabase.js'];
 for(var li=0;li<libs.length&&!(window.supabase&&window.supabase.createClient);li++){try{await loadScript(libs[li]);}catch(e){}}
 if(!(window.supabase&&window.supabase.createClient))return false;
 C.client=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:false,autoRefreshToken:false}});C.on=true;return true;}
function btnLbl(id,t){var b=$(id),l=b.querySelector('.lbl');if(l)l.textContent=t;else b.textContent=t;b.setAttribute('aria-label',t);b.title=t;}
function barUpdate(){var inM=!!C.konvoi;try{drawDev();}catch(e){}$('btnInvite').hidden=!(C.on&&(!inM||C.owner||C.role==='planer'));btnLbl('btnInvite',inM?'Einladungslink':'Einladen');
 $('btnLeave').hidden=!inM;btnLbl('btnLeave',C.owner?'Teilen beenden':'Verlassen');if(!inM){$('presence').textContent='';setSync('',localLabel());}}
async function cloudInit(){
 $('syncbar').hidden=false;setSync('',localLabel());$('btnInvite').hidden=true;$('btnLeave').hidden=true;
 if(!CFG.supabaseUrl||!CFG.supabaseAnonKey){return;}
 var code=codeFromHash(),st=readStore(),pl=planFromHash();
 if(code&&st&&st.code===code){if(pl&&!st.owner&&st.plan!==pl){st.plan=pl;writeStore(st);}clearHash();code='';}
 if(code){if(!(await ensureClient())){toast('Die Einladung konnte nicht geöffnet werden: keine Verbindung. Bitte Internetverbindung prüfen und den Link erneut öffnen.');barUpdate();return;}
  promptJoin(code,st,ownerFromHash(),planFromHash());barUpdate();return;}
 if(st&&st.code){if(navigator.onLine===false){await offlineOpen(st);return}setSync('busy','Verbinde …');if(!(await ensureClient())){setSync('off','Offline – zuletzt gespeicherter Stand');await offlineOpen(st);return;}await openMappe(st.code,st.owner||'',false,false,st.plan||'');return;}
 if(await ensureClient())barUpdate();
}
function promptJoin(code,st,own,plan){$('iname').value=MYNAME;$('imsg').textContent='';$('iown').hidden=!(st&&st.code);$('v-auth')._owner=own||'';$('v-auth')._plan=plan||'';
 $('v-auth-h').textContent=own?'Dieses Gerät verbinden':'Einladung zur gemeinsamen Planung';$('iintro').textContent=own?'Mit diesem Link arbeitest du auf diesem Gerät an deinem eigenen Roadbook weiter. Alle Änderungen gleichen sich laufend zwischen deinen Geräten und mit den Eingeladenen ab. Die Mitfahrerliste bleibt aus Datenschutzgründen auf jedem Gerät lokal.':plan?'Du wurdest zur Planung eingeladen. Du siehst und bearbeitest gemeinsam mit den anderen Planung, Päckchen und Abrechnung. Alles gleicht sich laufend ab.':'Du wurdest zum Roadbook eingeladen. Du siehst die Planung und erfasst Päckchen-Abgaben mit Fotos. Alles gleicht sich laufend ab.';$('ijoin').textContent=own?'Gerät verbinden':'Mitmachen';
 $('iown').textContent=st&&st.code?'Du arbeitest gerade in einer anderen gemeinsamen Planung mit. Mit „Mitmachen“ wechselst du in diese.':'';
 show('v-auth');$('v-auth')._code=code;setTimeout(function(){try{$('iname').focus();}catch(e){}},50);}
window.addEventListener('hashchange',async function(){var code=codeFromHash();if(!code)return;var st=readStore(),pl=planFromHash();if(st&&st.code===code){if(pl&&!st.owner&&st.plan!==pl&&C.konvoi){st.plan=pl;writeStore(st);clearHash();await flush();await openMappe(st.code,'',false,false,pl);toast('Du hast jetzt Planungsrechte.');return;}clearHash();return;}
 if(!(await ensureClient())){toast('Die Einladung konnte nicht geöffnet werden: keine Verbindung.');return;}promptJoin(code,st,ownerFromHash(),planFromHash());});
async function offlineOpen(st){
 if(!st.sid||!st.code)return;
 var mk=await mapKeys(st.code);
 if(mk.sid!==st.sid)return;
 C.konvoi={id:st.sid,name:''};C.offlineSid=st.sid;
 C.code=st.code;C.key=mk.key;C.tok=mk.tok;C.owner=!!st.owner;
 C.ownerSecret=st.owner||'';C.plan=st.owner||st.plan||'';
 C.planSecret=C.owner?await planFromOwner(st.owner):C.plan;
 C.role=C.owner||st.role==='planer'||(!st.role&&st.plan)?'planer':'helfer';
 C.rolesOn=st.rolesOn!==false;C.user={email:MYNAME||'Gast'};
 C.ver={};C.dirty={};M={};
 if(!C.owner)S=D0();
 try{
  if(!C.owner)mergeInto(JSON.parse(localStorage.getItem(guestKey())||'{}'));
  var cache=JSON.parse(localStorage.getItem(cacheKey())||'null');
  if(cache&&cache.year===new Date().getFullYear()){
   C.ver=cache.ver||{};if(cache.compared)deviceLast=cache.compared;
   Object.keys(cache.dirty||{}).forEach(function(k){
    if(canEdit(k)){unpack(k,cache.dirty[k]);C.dirty[k]=1;}
   });
  }
  M=JSON.parse(localStorage.getItem(MKEY+'-'+st.sid)||'{}');
 }catch(e){toast('Lokaler Stand konnte nicht vollständig geladen werden.');}
 abLoad();
 if(C.role!=='helfer'){
  await abMappe([],false);
  var items=abItems();
  Object.keys(items).forEach(function(k){AS.snap[k]=JSON.stringify(items[k]);});
 }
 initAll();barUpdate();applyRole();setSync('off','Offline – Änderungen werden lokal vorgemerkt');
}
async function reconnectMappe(){
 if(C.reconnecting)return;
 var st=readStore();
 if(!st||st.sid!==C.offlineSid)return;
 C.reconnecting=true;
 try{
  if(!C.client&&!(await ensureClient()))return;
  if(!C.konvoi||C.konvoi.id!==st.sid)return;
  await openMappe(st.code,st.owner||'',false,false,st.plan||'');
 }finally{C.reconnecting=false;}
}
/* Mappe öffnen (beitreten oder fortsetzen); fresh: gerade selbst angelegt */
async function openMappe(code,owner,fresh,dev,plan){
 leaveChannel();setSync('busy','Lade gemeinsame Planung …');
 var mk=await mapKeys(code);if(C.offlineSid!==mk.sid)C.offlineSid=null;C.konvoi={id:mk.sid,name:''};C.tok=mk.tok;C.key=mk.key;C.code=code;C.owner=!!owner;C.user={email:MYNAME||'Gast'};C.ownerSecret=owner||'';C.plan=owner||plan||'';C.planSecret=owner?await planFromOwner(owner):(plan||'');C.role='planer';C.rolesOn=false;
 try{var rr=await C.client.rpc('mappe_rolle',dbArgs({}));if(!rr.error&&rr.data){C.rolesOn=rr.data!=='alle';C.role=rr.data==='helfer'?'helfer':'planer';}else if(rr.error&&/zugang_widerrufen/i.test(rr.error.message||'')){C.konvoi=null;var stw=readStore();if(stw&&stw.code===code)writeStore(null);setSync('',localLabel());toast('Dein Zugang zu dieser gemeinsamen Planung wurde widerrufen. Du siehst wieder deinen eigenen Stand.');barUpdate();return false;}}catch(e){}
 var rows;try{rows=await dbRows(null);}catch(e){var msg=(e&&e.message)||'';C.konvoi=null;
  if(/mappe_unbekannt/i.test(msg)){var st=readStore();if(st&&st.code===code)writeStore(null);toast('Diese Einladung gibt es nicht mehr. Wer eingeladen hat, hat das Teilen beendet.');barUpdate();return false;}
  setSync('off','Offline – zuletzt gespeicherter Stand');var st2=readStore();if(st2)await offlineOpen(st2);return false;}
 C.offlineSid=null;var dec=[];try{for(var i=0;i<rows.length;i++){var d=await decRow(rows[i]);if(d)dec.push(d);}}catch(e){var known=readStore();C.konvoi=null;if(known&&known.sid===mk.sid)await offlineOpen(known);setSync('off','Daten nicht lesbar · lokalen Stand behalten');return false;}
 var mainRows=dec.filter(function(x){return !/^abr:/.test(x.bereich);});
 if(!fresh){var keepMf=S.mf;if(!C.owner||dev)S=D0();S.infos=S.infos||[];C.ver={};C.dirty={};
  if(!C.owner){S.infos=[];}
  mainRows.forEach(function(row){unpack(row.bereich,row.inhalt);C.ver[row.bereich]=row.version;});
  if(C.owner)S.mf=keepMf;
 }else{C.ver={};mainRows.forEach(function(row){C.ver[row.bereich]=row.version;});}
 normalize();
 writeStore({code:code,owner:owner||'',role:C.role,rolesOn:C.rolesOn,sid:mk.sid,plan:owner?'':(plan||'')});
 M={};try{var mm=localStorage.getItem(MKEY+'-'+mk.sid);if(mm)M=JSON.parse(mm)||{};}catch(e){}
 var cache=null,restored=[],lost=[];try{cache=JSON.parse(localStorage.getItem(cacheKey())||'null');}catch(e){}
 if(cache&&cache.dirty&&(!cache.year||cache.year===new Date().getFullYear()))Object.keys(cache.dirty).forEach(function(sec){if(!canEdit(sec))return;var sv=C.ver[sec]||0,cv=(cache.ver&&cache.ver[sec])||0;if(sv===cv){unpack(sec,clone(cache.dirty[sec]));C.dirty[sec]=1;restored.push(sec);}else{unpack(sec,clone(cache.dirty[sec]));C.ver[sec]=cv;C.dirty[sec]=1;restored.push(sec);lost.push(sec);}});
 normalize();saveLocal();show(null);initAll();
 if(restored.length){toast('Nicht gespeicherte Eingaben aus diesem Browser wiederhergestellt ('+restored.map(secName).join(', ')+'). Sie werden jetzt gespeichert.');setTimeout(flush,300);}
 if(lost.length)toast('Abweichende Stände werden vor dem Speichern verglichen.');
 saveCache();setSync('ok',syncLabel());barUpdate();try{applyRole();}catch(e){}
 var pkey=(MYNAME||'Gast')+'#'+rid();C.subOk=false;C.deviceKey=pkey;
 C.chan=C.client.channel('mappe-'+mk.sid,{config:{presence:{key:pkey},broadcast:{self:false}}})
  .on('broadcast',{event:'chg'},function(m){onRemote(m&&m.payload);})
  .on('presence',{event:'sync'},function(){if(!C.chan)return;var st=C.chan.presenceState(),n=Object.keys(st).filter(function(e){return e!==pkey;}).map(function(e){return e.split('#')[0];}).filter(function(v,i,a){return a.indexOf(v)===i;});$('presence').textContent=n.length?'Auch da: '+n.join(', '):'';})
  .subscribe(function(status){if(status==='SUBSCRIBED'){var again=C.subOk;C.subOk=true;trackDevice(true);if(again)resync();}else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'||status==='CLOSED'){C.subOk=false;}});
 if(dev&&typeof ab!=='undefined'&&ab){purgeReceiptDrafts();ab.rows=[];ab.belege=[];ab.finance={};abStore();}
 if(C.role!=='helfer')await abMappe(dec.filter(function(x){return /^abr:/.test(x.bereich);}),fresh);
 noteComparison();await verifyDevice();
 // Keep defaults initialized during rendering and receipt loading in the offline snapshot.
 if(C.konvoi?.id===mk.sid&&!deviceSaved())saveLocal();
 return true;
}
function leaveChannel(){deviceLast=0;deviceReadErrors.clear();deviceResult=null;if(C.chan&&C.client){try{C.client.removeChannel(C.chan);}catch(e){}}C.chan=null;C.subOk=false;$('presence').textContent='';}
/* zurück in den eigenen, lokalen Stand */
function backToLocal(){leaveChannel();var wasGuest=C.konvoi&&!C.owner,sid=C.konvoi&&C.konvoi.id;
 C.konvoi=null;C.owner=false;C.code='';C.tok='';C.key=null;C.ver={};C.dirty={};C.user=null;C.plan='';C.planSecret='';C.role='planer';C.rolesOn=false;writeStore(null);try{applyRole();}catch(e){}
 if(wasGuest){try{localStorage.removeItem(KEY+'-gast-'+sid);localStorage.removeItem('roadbook-cache-'+sid);}catch(e){}abLocalAgain(sid);
  S=D0();try{var raw=localStorage.getItem(KEY);if(raw)mergeInto(JSON.parse(raw));}catch(e){}M={};try{var rm=localStorage.getItem(MKEY);if(rm)M=JSON.parse(rm)||{};}catch(e){}}
 else{abLeave(true);try{localStorage.removeItem('roadbook-cache-'+sid);}catch(e){}}
 normalize();saveLocal();initAll();barUpdate();}
function mappeGone(){if(!C.konvoi)return;var g=!C.owner,rv=C.revoked;C.revoked=false;backToLocal();if(rv){toast('Dein Zugang zu dieser gemeinsamen Planung wurde widerrufen. Du siehst wieder deinen eigenen Stand.');return;}toast(g?'Die gemeinsame Planung wurde von der Person beendet, die eingeladen hat. Du siehst wieder deinen eigenen Stand.':'Die gemeinsame Planung gibt es nicht mehr. Deine Daten bleiben in diesem Browser.');}
async function startInvite(silent){
 if(!(await ensureClient())){show(null);toast('Keine Verbindung zur Datenbank. Bitte Internetverbindung prüfen.');return false;}
 var code=abNewCode(),mk=await mapKeys(code),ow=new Uint8Array(24);crypto.getRandomValues(ow);var owner=u8b64(ow);
 setSync('busy','Einladung wird vorbereitet …');
 var r=await C.client.rpc('mappe_anlegen',{p_sid:mk.sid,p_tok:mk.tok,p_owner:owner});
 if(r.error){setSync('off',localLabel());show(null);toast(/zu_viele/.test(r.error.message||'')?'Gerade wurden sehr viele Einladungen angelegt. Bitte in einer Stunde erneut versuchen.':/speicher_voll/.test(r.error.message||'')?'Der gemeinsame Speicher ist gerade voll. Bitte später erneut versuchen.':'Einladung konnte nicht angelegt werden: '+(r.error.message||'')+(/function|schema cache/i.test(r.error.message||'')?' – das SQL-Update update-einladung.sql fehlt in Supabase.':''));return;}
 var ok=await openMappe(code,owner,true);if(!ok)return;
 Object.keys(SECT).forEach(function(sec){if(canEdit(sec))C.dirty[sec]=1;});(S.abgaben||[]).forEach(function(a){C.dirty['abgabe:'+a.id]=1;});Object.keys(S.tank||{}).forEach(function(k){C.dirty['tank:'+k]=1;});
 saveCache();await flush();try{var pf=await C.client.rpc('mappe_zugang_pflicht',{p_sid:C.konvoi.id,p_tok:C.tok,p_owner:C.ownerSecret,p_an:true});if(!pf.error)C.pflicht=true;}catch(e){}if(silent)return true;showInvite();}
function showInvite(){var u=inviteUrl(),txt='Hier ist der Link zur gemeinsamen Planung im Roadbook Weihnachtspäckchenkonvoi'+(regionSub()?' ('+regionSub()+')':'')+':\n'+u;
 $('ilink').value=u;$('ishare').hidden=!navigator.share;try{$('iqr').innerHTML=qrLater(u,200)+'<span class="small mute">Zum Mitmachen mit der Handy-Kamera scannen</span>';}catch(e){$('iqr').innerHTML='';}
 $('iwa').href='https://wa.me/?text='+encodeURIComponent(txt);$('isms').href='sms:?&body='+encodeURIComponent(txt);
 $('imail').href='mailto:?subject='+encodeURIComponent('Einladung: Roadbook Weihnachtspäckchenkonvoi')+'&body='+encodeURIComponent(txt);
 $('ivmsg').textContent='';$('ivstep1').hidden=true;$('ivstep2').hidden=false;$('v-invite')._txt=txt;show('v-invite');}
$('btnInvite').addEventListener('click',function(){if(C.konvoi&&(C.owner||C.role==='planer'))showInvite();else if(!C.konvoi){$('ivstep1').hidden=false;$('ivstep2').hidden=true;$('ivname').value=MYNAME||(ab&&ab.name?String(ab.name).split(' ')[0]:'');$('ivmsg').textContent='';show('v-invite');setTimeout(function(){try{$('ivname').focus();}catch(e){}},50);}});
$('icreate').addEventListener('click',async function(){var n=$('ivname').value.trim();if(!n){$('ivmsg').textContent='Bitte deinen Namen eintragen.';return;}MYNAME=n;try{localStorage.setItem('roadbook-name',n);}catch(e){}
 this.disabled=true;$('ivmsg').textContent='Einladung wird vorbereitet …';try{await startInvite();}finally{this.disabled=false;}});
$('icancel').addEventListener('click',function(){show(null);});
$('btnLeave').addEventListener('click',async function(){var b=$('btnLeave');
 if(b.dataset.ask!=='1'){b.dataset.ask='1';btnLbl('btnLeave',C.owner?'Wirklich für alle beenden?':'Wirklich verlassen?');b.querySelector('.lbl')&&(b.querySelector('.lbl').style.display='inline');setTimeout(function(){b.dataset.ask='';var l=b.querySelector('.lbl');if(l)l.style.display='';barUpdate();},4000);return;}
 b.dataset.ask='';
 if(C.owner){await flush();await abKeepFiles();var r=await C.client.rpc('mappe_beenden',dbArgs({p_owner:C.ownerSecret}));
  if(r.error&&!/mappe_unbekannt/i.test(r.error.message||'')){toast('Beenden hat nicht geklappt: '+r.error.message);return;}
  backToLocal();toast('Teilen beendet. Die gemeinsamen Daten sind gelöscht, dein Stand bleibt in diesem Browser.');}
 else{backToLocal();toast('Du hast die gemeinsame Planung verlassen und siehst wieder deinen eigenen Stand.');}});
$('ijoin').addEventListener('click',async function(){var code=$('v-auth')._code;if(!code)return;
 MYNAME=$('iname').value.trim();if(!MYNAME){$('imsg').textContent='Bitte deinen Namen eintragen, damit die anderen sehen, wer mitarbeitet.';return;}
 try{localStorage.setItem('roadbook-name',MYNAME);}catch(e){}
 $('imsg').textContent='Verbinde …';if(C.konvoi){await flush();if(C.owner){toast('Deine eigene geteilte Planung bleibt bestehen und ist über deinen Link erreichbar.');}backToLocal();}
 clearHash();var own=$('v-auth')._owner||'',pl=$('v-auth')._plan||'',ok=await openMappe(code,own,false,!!own,pl);if(ok){show(null);toast(own?'Gerät verbunden. Dein Bearbeitungsstand gleicht sich jetzt laufend ab.':C.role==='helfer'?'Du bist dabei. Du kannst Päckchen-Abgaben erfassen und siehst die Planung. Alles gleicht sich laufend ab.':'Du arbeitest jetzt mit. Änderungen aller Beteiligten erscheinen sofort.');}else show(null);});
$('inot').addEventListener('click',function(){clearHash();show(null);barUpdate();});
$('v-invite').addEventListener('click',async function(e){var t=e.target;
 if(t.id==='icopy'){try{await navigator.clipboard.writeText($('ilink').value);$('ivmsg').textContent='Link kopiert.';}catch(x){$('ilink').select();$('ivmsg').textContent='Link markiert, bitte kopieren.';}}
 else if(t.id==='ishare'){try{await navigator.share({title:'Roadbook Weihnachtspäckchenkonvoi',text:$('v-invite')._txt.split('\n')[0],url:$('ilink').value});}catch(x){}}
 else if(t.id==='iclose')show(null);});
window.addEventListener('beforeunload',function(e){if(Object.keys(C.dirty).length){flush();e.preventDefault();e.returnValue='';}});

/* ---------- Hin- und Rückfahrt ---------- */
var TRIP=null,UITRIP=false;
function T(){return TRIP||S;}
function KP(){return TRIP?'r':'';}
function withTrip(o,fn){var p=TRIP;TRIP=o||null;try{return fn();}finally{TRIP=p;}}
function uiT(){return UITRIP?S.rueck:null;}
function UI(fn){return function(){var a=arguments,th=this;return withTrip(uiT(),function(){return fn.apply(th,a);});};}
function touchT(){if(T()!==S)touch('rueck');else touch.apply(null,arguments);}
function rueckOn(){var R=S.rueck;return !!(R&&(R.start.name||R.ziel.name||R.start.lat!=null||R.ziel.lat!=null||R.vias.length));}
function rueckSync(){var R=S.rueck;if(!R)return false;var ch=false;
 function same(a,b){return (a.name||'')===(b.name||'')&&a.lat===b.lat&&a.lon===b.lon&&(a.addr||'')===(b.addr||'');}
 function take(dst,src){return Object.assign({},dst,{name:src.name||'',lat:src.lat==null?null:src.lat,lon:src.lon==null?null:src.lon,addr:src.addr||''});}
 if(!R.startOwn&&!same(R.start,S.ziel)){R.start=take(R.start,S.ziel);ch=true;}
 if(!R.zielOwn&&!same(R.ziel,S.start)){R.ziel=take(R.ziel,S.start);ch=true;}
 if(ch)R.route=null;return ch;}
/* ---------- Stationen ---------- */
function stationList(){var p=KP(),a=[{k:'start',o:T().start,key:p+'start'}];T().vias.forEach(function(v,i){a.push({k:'via',o:v,i:i,key:p+'v'+v.id});});a.push({k:'ziel',o:T().ziel,key:p+'ziel'});return a;}
function vt(s){return s.k==='via'?s.o.type:s.k;}
function isPause(s){return vt(s)==='pause';}
function isStop(s){return vt(s)!=='hinweis';}
function label(s){return s.k==='start'?'Start':s.k==='ziel'?'Ziel':VT[s.o.type]||'Zwischenhalt';}
function fixLeg(){var n=T().vias.length+1;while(T().legKm.length<n)T().legKm.push(0);T().legKm.length=n;}
function stationsKm(){fixLeg();var c=[0],t=0;for(var i=0;i<T().legKm.length;i++){t+=num(T().legKm[i]);c.push(t);}return c;}
function dwellOf(s){return s.k==='via'?num(s.o.dwell):0;}
function needCard(){return num(S.lkw)>0;}
var CARDTXT='Bei Lkw muss die Fahrerkarte immer gesteckt sein. Beim Fahrerwechsel im Lkw die Karte des neuen Fahrers stecken.';
var MEDTXT='Medizinischer Notfall: zuerst das medizinische Personal der Tour ansprechen. In akuten Notfällen Notruf 112, rund um die Uhr erreichbar.';
function stName(s){return s.o.name||(isPause(s)?'Pausenort offen':label(s));}

/* ---------- Geometrie ---------- */
function dec(str,pr){var i=0,lat=0,lon=0,out=[],f=Math.pow(10,pr);
 while(i<str.length){var b,s=0,r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<s;s+=5;}while(b>=32);lat+=(r&1)?~(r>>1):(r>>1);
  s=0;r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<s;s+=5;}while(b>=32);lon+=(r&1)?~(r>>1):(r>>1);out.push([lat/f,lon/f]);}
 return out;}
function hav(a,b){var R=6371,t=Math.PI/180,dl=(b[0]-a[0])*t,dn=(b[1]-a[1])*t,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a[0]*t)*Math.cos(b[0]*t)*Math.sin(dn/2)*Math.sin(dn/2);return 2*R*Math.asin(Math.sqrt(x));}
function px(lat,lon,z){var n=256*Math.pow(2,z),r=lat*Math.PI/180;return[(lon+180)/360*n,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n];}
function ll(x,y,z){var n=256*Math.pow(2,z);return[Math.atan(Math.sinh(Math.PI*(1-2*y/n)))*180/Math.PI,x/n*360-180];}
function simplify(pts,cum,f){var Pp=[],Cc=[],last=-1;for(var i=0;i<pts.length;i++){var c=cum[i]*f;if(last<0||c-last>=0.3||i===pts.length-1){Pp.push([Math.round(pts[i][0]*1e5)/1e5,Math.round(pts[i][1]*1e5)/1e5]);Cc.push(Math.round(c*100)/100);last=c;}}return{pts:Pp,cum:Cc};}

/* ---------- Netz ---------- */
async function fj(url,opt,ms){var c=new AbortController(),t=setTimeout(function(){c.abort();},ms||40000);
 try{var r;try{r=await fetch(url,Object.assign({signal:c.signal},opt||{}));}catch(e){if(e&&e.name!=='AbortError'){netBlocked=true;}throw e;}
  netBlocked=false;
  if(!r.ok){var tx='';try{tx=(await r.text()).slice(0,160);}catch(e){}throw new Error('HTTP '+r.status+(tx?' – '+tx:''));}
  return await r.json();}finally{clearTimeout(t);}}
function netMsg(e){
 if(e&&e.name==='AbortError')return 'Zeitüberschreitung bei OpenStreetMap. Bitte erneut versuchen.';
 if(e&&/^HTTP/.test(e.message))return 'OpenStreetMap-Dienst meldet: '+e.message;
 return 'Keine Verbindung zu OpenStreetMap. Koordinaten und Kilometer gehen auch von Hand.';}
async function route2(locs){
 var legs=[],pts=[],profile='truck',why='';
 try{
  var q={locations:locs.map(function(l){return{lat:l[0],lon:l[1],type:'break'};}),costing:'truck',costing_options:{truck:{weight:num(S.truck.weight)||40,height:num(S.truck.height)||4,width:num(S.truck.width)||2.55,length:num(S.truck.length)||16.5}},directions_options:{units:'kilometers',language:'de-DE'}};
  var r=await fj(VAL+'?json='+encodeURIComponent(JSON.stringify(q)),null,60000);
  r.trip.legs.forEach(function(l,i){var d=dec(l.shape,6);pts=pts.concat(i?d.slice(1):d);legs.push(l.summary.length);});
 }catch(e1){
  if(netBlocked)throw e1;why=e1.message||'';profile='car';legs=[];pts=[];
  var u=OSRM+locs.map(function(l){return l[1]+','+l[0];}).join(';')+'?overview=full&geometries=polyline6&steps=false';
  var r2=await fj(u,null,60000),rt=r2.routes[0];pts=dec(rt.geometry,6);rt.legs.forEach(function(l){legs.push(l.distance/1000);});
 }
 var cum=[0];for(var i=1;i<pts.length;i++)cum.push(cum[i-1]+hav(pts[i-1],pts[i]));
 var tot=legs.reduce(function(a,b){return a+b;},0),f=cum[cum.length-1]>0?tot/cum[cum.length-1]:1,sp=simplify(pts,cum,f);
 return{pts:sp.pts,cum:sp.cum,legs:legs,profile:profile,why:why};
}

/* ---------- Karten ---------- */
var tileCache={};
function tsrc(){return TS[P.tiles]||TS.osm;}
function loadTile(z,x,y){
 var src=tsrc(),k=z+'/'+x+'/'+y,ck=(TS[P.tiles]?P.tiles:'osm')+'|'+k;if(tileCache[ck])return tileCache[ck];
 const cache=tileCache;
 cache[ck]=(async()=>{
  for(const base of src.u){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
   try{
    // OSM requires a genuine web referrer. Never send the path or query.
    const response=await fetch(base+k+'.png',{credentials:'omit',referrerPolicy:'strict-origin',signal:controller.signal});
    if(!response.ok)continue;
    const blob=await response.blob();
    if(!blob.type.startsWith('image/'))continue;
    const img=new Image(),url=URL.createObjectURL(blob);
    try{img.src=url;await img.decode();if(img.naturalWidth===256&&img.naturalHeight===256)return img}
    finally{URL.revokeObjectURL(url)}
   }catch{}finally{clearTimeout(timer)}
  }
  delete cache[ck];return null;
 })();
 return cache[ck];
}
function routeSig(){var R=T().route;return (TS[P.tiles]?P.tiles:'osm')+'|'+(R?R.pts.length+':'+R.cum[R.cum.length-1]:'0');}
async function renderMap(job){
 var v=job.view,w=v.w,h=v.h,cv=document.createElement('canvas');cv.width=w;cv.height=h;var g=cv.getContext('2d');
 g.fillStyle='#e8ece9';g.fillRect(0,0,w,h);
 var c=px(v.lat,v.lon,v.z),x0=c[0]-w/2,y0=c[1]-h/2,n=Math.pow(2,v.z),ok=0,jobs=[];
 for(var tx=Math.floor(x0/256);tx<=Math.floor((x0+w)/256);tx++)for(var ty=Math.floor(y0/256);ty<=Math.floor((y0+h)/256);ty++){
  if(ty<0||ty>=n)continue;
  (function(tx,ty){jobs.push(loadTile(v.z,((tx%n)+n)%n,ty).then(function(img){if(img){g.drawImage(img,tx*256-x0,ty*256-y0);ok++;}}));})(tx,ty);
 }
 await Promise.all(jobs);
 if(!ok||ok!==jobs.length)return{err:'tiles'};
 g.lineJoin='round';g.lineCap='round';
 (job.lines||[]).forEach(function(L){var Pp=L.pts;if(!Pp||Pp.length<2)return;
  [['rgba(255,255,255,.9)',L.w+4],[L.col,L.w]].forEach(function(st){
   g.beginPath();for(var i=0;i<Pp.length;i++){var p=px(Pp[i][0],Pp[i][1],v.z);if(i)g.lineTo(p[0]-x0,p[1]-y0);else g.moveTo(p[0]-x0,p[1]-y0);}
   g.strokeStyle=st[0];g.lineWidth=st[1];g.stroke();});});
 (job.markers||[]).forEach(function(m){
  var p=px(m.lat,m.lon,v.z),x=p[0]-x0,y=p[1]-y0,r=m.label.length>1?13:11;
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=m.col;g.fill();g.lineWidth=3;g.strokeStyle='#fff';g.stroke();
  g.fillStyle='#fff';g.font='bold 12px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(m.label,x,y+0.5);
 });
 g.font='11px Arial,sans-serif';var at=tsrc().a,aw=g.measureText(at).width+10;
 g.fillStyle='rgba(255,255,255,.85)';g.fillRect(w-aw,h-17,aw,17);g.fillStyle='#333';g.textAlign='right';g.textBaseline='middle';g.fillText(at,w-5,h-8);
 try{return{url:cv.toDataURL('image/jpeg',0.82)};}catch(e){return{err:'taint'};}
}
function defZ(s){return s.o.lat!=null?tsrc().max:13;}
function stView(s){var o=s.o,c=o.lat!=null?[o.lat,o.lon]:(o.ref?[o.ref.lat,o.ref.lon]:null);if(!c)return null;return{lat:c[0],lon:c[1],z:Math.min(o.lat!=null&&o.z?o.z:defZ(s),tsrc().max),w:640,h:360};}
function fitView(pts,w,h){
 if(!pts.length)return null;var a=90,b=-90,c=180,d=-180;pts.forEach(function(p){a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);d=Math.max(d,p[1]);});
 for(var z=14;z>3;z--){var p1=px(b,c,z),p2=px(a,d,z);if(p2[0]-p1[0]<=w-70&&p2[1]-p1[1]<=h-70)break;}
 var q1=px(b,c,z),q2=px(a,d,z),m=ll((q1[0]+q2[0])/2,(q1[1]+q2[1])/2,z);return{lat:m[0],lon:m[1],z:z,w:w,h:h};
}
function slicePts(R,a,b){if(!R)return[];var o=[];for(var i=0;i<R.pts.length;i++){if(R.cum[i]>=a-0.01&&R.cum[i]<=b+0.01)o.push(R.pts[i]);}return o;}
function sampled(Pp,max){var o=[],st=Math.max(1,Math.floor(Pp.length/max));for(var i=0;i<Pp.length;i+=st)o.push(Pp[i]);if(Pp.length)o.push(Pp[Pp.length-1]);return o;}
var MAINC='#b3261e';
var NEED={};
function buildJobs(){var J=withTrip(null,buildJobs0);if(rueckOn())Object.assign(J,withTrip(S.rueck,buildJobs0));return J;}
function buildJobs0(){
 var J={},st=stationList(),rs=routeSig(),pts=[],main=T().route?[{pts:T().route.pts,col:MAINC,w:4}]:[];
 st.forEach(function(s,i){
  if(s.o.lat!=null)pts.push([s.o.lat,s.o.lon]);
  var v=stView(s);if(!v)return;
  var mk=[];
  if(s.k==='via'&&s.o.ref)mk.push({lat:s.o.ref.lat,lon:s.o.ref.lon,label:'!',col:'#c77700'});
  if(s.o.lat!=null)mk.push({lat:s.o.lat,lon:s.o.lon,label:String(i+1),col:s.o.type==='hinweis'?'#1d4f8a':'#1d5c45'});
  J[s.key]={key:s.key,view:v,markers:mk,lines:main};
 });
 var tl=[];S.teams.forEach(function(t){var r=S.teamRoutes[t.id];if(r&&r.pts)tl.push({pts:r.pts,col:t.farbe||'#555',w:3});});
 if(T().route)pts=pts.concat(sampled(T().route.pts,400));
 S.teams.forEach(function(t){var r=S.teamRoutes[t.id];if(r&&r.pts)pts=pts.concat(sampled(r.pts,100));if(t.ab&&t.ziel&&t.ziel.lat!=null)pts.push([t.ziel.lat,t.ziel.lon]);});
 var allMk=st.filter(function(s){return s.o.lat!=null&&isStop(s);}).map(function(s){return{lat:s.o.lat,lon:s.o.lon,label:String(st.indexOf(s)+1),col:isPause(s)?'#c77700':'#1d5c45'};});
 S.teams.forEach(function(t){if(t.ab&&t.ziel&&t.ziel.lat!=null)allMk.push({lat:t.ziel.lat,lon:t.ziel.lon,label:'Z',col:t.farbe||'#555'});});
 if(pts.length>1){var ov=fitView(pts,1000,560);if(ov)J[KP()+'ov']={key:KP()+'ov',view:ov,lines:main.concat(tl),markers:allMk};}
 var R=sched();
 R.etappen.forEach(function(e,j){
  var a=e.from.s.o,b=e.to.s.o;if(a.lat==null||b.lat==null)return;
  var lp=slicePts(T().route,e.from.km,e.to.km),fp=lp.concat([[a.lat,a.lon],[b.lat,b.lon]]);
  var v=fitView(fp,640,360);if(!v)return;
  J[KP()+'et'+j]={key:KP()+'et'+j,view:v,lines:main,markers:[{lat:a.lat,lon:a.lon,label:String(e.from.i+1),col:'#1d5c45'},{lat:b.lat,lon:b.lon,label:String(e.to.i+1),col:isPause(e.to.s)?'#c77700':'#1d5c45'}].concat(e.hints.filter(function(h){return h.s.o.lat!=null;}).map(function(h){return{lat:h.s.o.lat,lon:h.s.o.lon,label:'i',col:'#1d4f8a'};}))};
 });
 S.teams.forEach(function(t){var r=S.teamRoutes[t.id];if(!r||!r.pts||!r.pts.length)return;var v=fitView(sampled(r.pts,300),640,360);if(v)J['tm'+t.id]={key:'tm'+t.id,view:v,lines:[{pts:r.pts,col:t.farbe||'#555',w:4}],markers:[{lat:r.pts[0][0],lon:r.pts[0][1],label:'K',col:'#1d5c45'},{lat:r.pts[r.pts.length-1][0],lon:r.pts[r.pts.length-1][1],label:'Z',col:t.farbe||'#555'}]};});
 if(!TRIP)uList().forEach(function(u,i){if(u.lat==null)return;J['u'+u.id]={key:'u'+u.id,view:{lat:u.lat,lon:u.lon,z:Math.min(17,tsrc().max),w:640,h:360},markers:[{lat:u.lat,lon:u.lon,label:'H',col:'#6a1b9a'}],lines:[]};});
 for(var k in J){J[k].sig=JSON.stringify([J[k].view,J[k].markers,rs,(J[k].lines||[]).map(function(l){return l.col+l.pts.length;})]);}
 return J;
}
function mapStoreKey(){return C.konvoi?MKEY+'-'+C.konvoi.id:MKEY;}
var MAPMAX=1500000;
function saveMaps(){var keep={};for(var k in M)if(NEED[k])keep[k]=M[k];M=keep;
 /* Kartenbilder bekommen höchstens 1,5 MB, damit für die Planung immer Platz bleibt. Was nicht passt, bleibt nur bis zum Schließen sichtbar. */
 var ks=Object.keys(M),out={},len=2;for(var i=ks.length-1;i>=0;i--){var l=ks[i].length+String(M[ks[i]]).length+6;if(len+l>MAPMAX)continue;out[ks[i]]=M[ks[i]];len+=l;}
 try{localStorage.setItem(mapStoreKey(),JSON.stringify(out));}catch(e){try{localStorage.removeItem(mapStoreKey());}catch(x){}}}
var mapQ=null,mapAgain=false,mapRefresh=0;
function refreshRoadMaps(){
 if(navigator.onLine===false){toast('Offline · Gespeicherte Karten bleiben verfügbar.');return}
 tileCache={};mapsFailed=false;mapRefresh++;for(const m of Object.values(M))if(m)delete m.tileVersion;ensureMaps();
}
window.addEventListener('online',()=>{mapsFailed=false;ensureMapsSoon()});
function updateMapEls(key){
 var j=NEED[key],c=M[key],fresh=j&&c&&c.sig===j.sig&&c.url;
 document.querySelectorAll('[data-mapwrap="'+key+'"]').forEach(function(w){
  var img=w.querySelector('img'),msg=w.querySelector('.mapmsg');
  if(fresh){if(img.getAttribute('src')!==c.url)img.src=c.url;img.hidden=false;msg.hidden=true;w.classList.remove('loading');}
  else if(c&&c.url&&!mapsFailed){img.src=c.url;img.hidden=false;msg.hidden=true;w.classList.add('loading');}
  else{img.hidden=true;msg.hidden=false;msg.textContent=mapsFailed?'Karte nicht verfügbar. Verbindung prüfen und unter Einstellungen die Karten neu erzeugen.':'Karte wird erzeugt …';}
 });
}
function ensureMaps(){
 NEED=buildJobs();for(var k in NEED)updateMapEls(k);
 if(mapQ){mapAgain=true;return mapQ;}
 mapQ=(async function(){
  await null;
  try{
   do{mapAgain=false;
    var keys=Object.keys(NEED),refresh=mapRefresh,scope=mapStoreKey();
    for(var n=0;n<keys.length;n++){var k=keys[n],j=NEED[k];if(!j)continue;
     const cached=M[k];
     if(cached?.sig===j.sig&&cached.url&&(navigator.onLine===false||cached.tileVersion===2))continue;
     if(mapsFailed||navigator.onLine===false){mapsFailed=true;updateMapEls(k);continue;}
     var r=await renderMap(j);
     if(scope!==mapStoreKey())return;
     if(refresh!==mapRefresh||NEED[k]?.sig!==j.sig){mapAgain=true;break}
     if(!r.url&&cached?.url&&cached.sig===j.sig)toast('Kartenabruf fehlgeschlagen. Gespeicherte Ansicht bleibt erhalten.');
     if(r.url){M[k]={sig:j.sig,url:r.url,view:j.view,tileVersion:2};}else{mapsFailed=true;}
     updateMapEls(k);if(mapAgain)break;}
   }while(mapAgain);
   saveMaps();
  }catch(e){if(window.console)console.warn('Karten:',e);}
  finally{mapQ=null;}
 })();
 return mapQ;
}
var mapT=null;function ensureMapsSoon(){clearTimeout(mapT);mapT=setTimeout(ensureMaps,250);}
function mapBox(key,pick,alt){return '<div class="map loading" data-mapwrap="'+key+'"><img alt="'+esc(alt)+'"'+(pick?' class="pick" data-pick="'+key+'" title="Klick setzt den Ort"':'')+' hidden><span class="mapmsg">Karte wird erzeugt …</span>'+(pick?'<div class="mapctl"><button type="button" data-zoom="1" aria-label="Hineinzoomen">+</button><button type="button" data-zoom="-1" aria-label="Herauszoomen">−</button></div>':'')+'</div>';}

/* ---------- Zeitplan ---------- */
function calendarDate(){
 var d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function entryDate(){
 var today=calendarDate(),departure=S.date;
 return departure&&today.slice(0,4)!==departure.slice(0,4)?departure:today;
}
function startTime(){var o=T(),d=(o!==S&&o.date)||S.date||new Date().toISOString().slice(0,10),p=d.split('-'),q=((o!==S?o.time:'')||S.time||DEF.time).split(':');return new Date(+p[0],(+p[1]||1)-1,+p[2]||1,+q[0]||0,+q[1]||0).getTime();}
function sched(){
 var st=stationList(),cum=stationsKm(),sp=num(S.speed)||70,t=startTime();
 var rows=[],drive=0,stand=0,wc=0;
 st.forEach(function(s,i){
  var legKm=0,legMin=0,w=[];
  if(i>0){legKm=cum[i]-cum[i-1];var rounded=Math.round(cum[i]/sp*60);legMin=rounded-drive;t+=legMin*60000;drive=rounded;}
  var arr=new Date(t);
  if(isPause(s))wc++;
  var dw=dwellOf(s,arr);stand+=dw;t+=dw*60000;var dep=new Date(t);
  if(s.k==='via'&&s.o.lat==null)w.push('Ort noch nicht gewählt.');
  rows.push({s:s,i:i,km:cum[i],legKm:legKm,legMin:legMin,arr:arr,dep:dep,dwell:dw,warn:w});
 });
 var stops=rows.filter(function(r){return isStop(r.s);}),et=[];
 for(var j=1;j<stops.length;j++){(function(a,b){
  et.push({from:a,to:b,km:b.km-a.km,min:Math.round(b.km/sp*60)-Math.round(a.km/sp*60),hints:rows.filter(function(r){return r.i>a.i&&r.i<b.i;}),splits:S.teams.filter(function(t){return t.ab===b.s.key;})});})(stops[j-1],stops[j]);}
 var branches=S.teams.filter(function(t){return t.ab;}).map(function(t){
  var r=rows.find(function(x){return x.s.key===t.ab;}),tr=S.teamRoutes[t.id];if(!r)return null;
  var km=tr?num(tr.km):0;
  return{team:t,row:r,km:km,min:Math.round(km/sp*60),arr:new Date(r.dep.getTime()+Math.round(km/sp*60)*60000)};
 }).filter(Boolean);
 return{rows:rows,total:cum[cum.length-1],drive:drive,stand:stand,wc:wc,etappen:et,branches:branches};
}
var dfmt=new Intl.DateTimeFormat('de-DE',{weekday:'short',day:'2-digit',month:'2-digit'}),tfmt=new Intl.DateTimeFormat('de-DE',{hour:'2-digit',minute:'2-digit'});
function hm(m){m=Math.round(m);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+' h';}
function stamp(d){return dfmt.format(d)+', '+tfmt.format(d);}
function kmf(x){return (x<10&&x>0?(Math.round(x*10)/10):Math.round(x)).toLocaleString('de-DE')+' km';}

/* ---------- Ortssuche ---------- */
var coordRe=/^\s*(-?\d{1,2}(?:[.,]\d+)?)\s*[,; ]\s*(-?\d{1,3}(?:[.,]\d+)?)\s*$/;
function parseCoord(q){var m=q.match(coordRe);if(!m)return null;var la=parseFloat(m[1].replace(',','.')),lo=parseFloat(m[2].replace(',','.'));return Math.abs(la)<=90&&Math.abs(lo)<=180?[la,lo]:null;}
var KIND={services:'Raststätte / Autohof',rest_area:'Rastplatz',fuel:'Tankstelle',parking:'Parkplatz',city:'Stadt',town:'Ort',village:'Ort',hamlet:'Ort',suburb:'Ortsteil',house:'Adresse',building:'Adresse',residential:'Straße',primary:'Straße',secondary:'Straße',tertiary:'Straße',unclassified:'Straße',service:'Straße',trunk:'Straße',motorway:'Autobahn',street:'Straße',hotel:'Hotel',motel:'Motel',restaurant:'Restaurant',fast_food:'Restaurant',truck_stop:'Autohof'};
function kindOf(a,b){return KIND[b]||KIND[a]||'';}
function addrNom(d){var a=d.address||{};var road=a.road||a.pedestrian||a.street||'',st=(road+(a.house_number?' '+a.house_number:'')).trim(),pl=[a.postcode,a.city||a.town||a.village||a.municipality||a.county].filter(Boolean).join(' ');return [st,pl,a.country].filter(Boolean).join(', ');}
function addrPh(p){var st=((p.street||'')+(p.housenumber?' '+p.housenumber:'')).trim(),pl=[p.postcode,p.city||p.district||p.county].filter(Boolean).join(' ');return [st,pl,p.country].filter(Boolean).join(', ');}
function routeCountry(){
 var region=regionOf()||'';
 return /^Rumänien/.test(region)?'ro':({'Albanien':'al','Bulgarien':'bg','Moldawien':'md'})[region]||'';
}
function placeRank(h,q,country){
 var match=country&&h.country===country,exact=h.name.toLowerCase()===q.toLowerCase();
 return (match?20:0)+(exact?5:0)+(h.city?3:0);
}
async function placeSearch(q,c,country){
 var nu=NOM+'?format=jsonv2&addressdetails=1&limit=8&accept-language=de&q='+encodeURIComponent(q);
 if(country)nu+='&countrycodes='+country;
 if(c&&!country){var dl=1.5,dn=1;nu+='&viewbox='+(c[1]-dl)+','+(c[0]+dn)+','+(c[1]+dl)+','+(c[0]-dn);}
 var pu=PHOTON+'?limit=8&lang=de&q='+encodeURIComponent(q)+(c?'&lat='+c[0]+'&lon='+c[1]:'');
 if(country){
   var land={ro:'Romania',bg:'Bulgaria',al:'Albania',md:'Moldova'}[country];
   pu=PHOTON+'?limit=8&q='+encodeURIComponent(land&&!q.includes(',')?q+', '+land:q);
 }
  var res=await Promise.allSettled([fj(nu,null,20000),fj(pu,null,20000)]),out=[];
 if(res[0].status==='fulfilled')(res[0].value||[]).forEach(function(d){var A0=d.address||{},rd=((A0.road||'')+(A0.house_number?' '+A0.house_number:'')).trim(),ct=A0.city||A0.town||A0.village||A0.municipality||'';var nm=d.name||(rd?[rd,ct].filter(Boolean).join(', '):String(d.display_name).split(',')[0]);out.push({name:nm,full:d.display_name,lat:+d.lat,lon:+d.lon,kind:kindOf(d.category,d.type),country:A0.country_code||'',city:d.addresstype==='city'||d.type==='city',addr:addrNom(d)});});
 if(res[1].status==='fulfilled')((res[1].value||{}).features||[]).forEach(function(f){var p=f.properties||{},g=f.geometry&&f.geometry.coordinates;if(!g)return;var ad=addrPh(p),rd2=((p.street||'')+(p.housenumber?' '+p.housenumber:'')).trim(),nm=p.name||[rd2,p.city||p.district].filter(Boolean).join(', ')||q;out.push({name:nm,full:[p.name,ad].filter(Boolean).join(', '),lat:g[1],lon:g[0],kind:kindOf(p.osm_key,p.osm_value)||kindOf('',p.type),country:String(p.countrycode||'').toLowerCase(),city:p.osm_value==='city',addr:ad});});
 if(res[0].status==='rejected'&&res[1].status==='rejected')throw res[0].reason;
 var uniq=[];out.forEach(function(h){if(!uniq.some(function(u){return hav([u.lat,u.lon],[h.lat,h.lon])<0.15&&(u.name===h.name||!h.name);}))uniq.push(h);});
 if(country||c)uniq.sort(function(a,b){
 var weight=country?placeRank(b,q,country)-placeRank(a,q,country):0;
 return weight||(c?hav(c,[a.lat,a.lon])-hav(c,[b.lat,b.lon]):0);
 });
 return uniq.slice(0,10);
}
async function nearbyRest(c,radius){
 var A='(around:'+(radius||20000)+','+c[0].toFixed(5)+','+c[1].toFixed(5)+')';
 var q='[out:json][timeout:25];(nwr["highway"="services"]'+A+';nwr["highway"="rest_area"]'+A+';nwr["amenity"="fuel"]["hgv"~"yes|designated"]'+A+';nwr["amenity"="fuel"][~"^(brand|name|operator|network)$"~"'+netzRx()+'",i]'+A+';nwr["amenity"="parking"]["hgv"~"yes|designated"]'+A+';nwr["amenity"="parking"]["capacity:hgv"]'+A+';);out center tags 80;';
 var j=await fj(OVP,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(q)},40000),out=[];
 (j.elements||[]).forEach(function(el){var t=el.tags||{},la=el.lat!=null?el.lat:(el.center&&el.center.lat),lo=el.lon!=null?el.lon:(el.center&&el.center.lon);if(la==null)return;
  var tp=t.amenity==='fuel'&&isNetz(t),kind=tp?netzName()+'-Tankstelle':t.highway==='services'?'Raststätte / Autohof':t.highway==='rest_area'?'Rastplatz':t.amenity==='fuel'?'Tankstelle (Lkw)':'Lkw-Parkplatz';
  var nm=t.name||t.brand||t.operator||kind,extra=[t.ref?'Autobahn '+t.ref:'',t['capacity:hgv']?t['capacity:hgv']+' Lkw-Stellplätze':'',t.toilets==='yes'?'WC':''].filter(Boolean).join(' · ');
  out.push({tp:tp,name:nm,full:[nm,extra].filter(Boolean).join(' · '),lat:la,lon:lo,kind:kind,addr:[t['addr:street']?(t['addr:street']+' '+(t['addr:housenumber']||'')).trim():'',[t['addr:postcode'],t['addr:city']].filter(Boolean).join(' ')].filter(Boolean).join(', ')});});
 out.sort(function(a,b){return (b.tp?1:0)-(a.tp?1:0)||hav(c,[a.lat,a.lon])-hav(c,[b.lat,b.lon]);});
 var uniq=[];out.forEach(function(h){if(!uniq.some(function(u){return hav([u.lat,u.lon],[h.lat,h.lon])<0.1;}))uniq.push(h);});
 return uniq.slice(0,15);
}
function hitsHtml(r,c){return r.map(function(d,j){return '<button type="button" class="hit" data-hit="'+j+'">'+(d.tp?'<span class="fbadge tp">T</span>':'')+'<b>'+esc(d.name)+'</b>'+(d.kind?' · '+esc(d.kind):'')+'<small>'+esc(d.full)+(c?' · '+hav(c,[d.lat,d.lon]).toFixed(1).replace('.',',')+' km entfernt':'')+'</small></button>';}).join('');}

/* ---------- Planung: Stationen ---------- */
function statusOf(o){return o.lat!=null?'<span class="ok">Ort gesetzt</span> · '+o.lat.toFixed(4)+', '+o.lon.toFixed(4):(o.name?'Noch nicht gesucht':'');}
function drawStations(){withTrip(uiT(),drawStations0);}
var STI={aufenthalt:'M3 18V8M3 14h18v4M21 18v-4a3 3 0 0 0-3-3h-8v3M7 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4',start:'M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5',ziel:'M5 21V4M5 4h11l-2 4 2 4H5',pause:'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3.5v2.5M12 3.5v2.5',
 tanken:'M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3',halt:'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
 hinweis:'M12 3l9.5 17h-19zM12 10v4.5M12 17.5h.01'};
var STD={pause:'Fahrerwechsel, Lenkzeitpause',tanken:'Tankstelle, Tankpool zuerst',halt:'Treffpunkt, Übergabe, Abholung',aufenthalt:'Stadt vor Ort: Nächte und Weiterfahrt',hinweis:'Grenze, Maut, Hinweis ohne Halt'};
function stIco(t){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(STI[t]||STI.halt)+'"/></svg>';}
function drawStations0(){
 fixLeg();var st=stationList(),R=sched(),h='';
 st.forEach(function(s,i){
  var o=s.o,t=vt(s),lab=label(s),pick=!!stView(s),id='s-'+s.key,r=R.rows[i]||{},meta=[];
  if(i>0){
   var lk=num(T().legKm[i-1]);
   h+='<div class="stgap"><span class="stleg">'+(lk?kmf(lk)+' · '+hm(lk/(num(S.speed)||70)*60):'km offen')+'</span><button type="button" class="stins" data-ins="'+(i-1)+'" aria-label="Stopp zwischen '+(i)+' und '+(i+1)+' einfügen" title="Stopp hier einfügen">+</button></div>';}
  if(s.k==='start')meta.push('Abfahrt '+stamp(r.dep));
  else if(r.arr)meta.push((isStop(s)?'Ankunft ':'Durchfahrt ')+stamp(r.arr));
  if(s.k==='via'&&o.type==='aufenthalt'&&r.arr)meta.push(dwTxt(r));else if(s.k==='via'&&isStop(s)&&num(o.dwell))meta.push(Math.round(num(o.dwell))+' Min.');
  if(s.k==='ziel'&&T()===S&&num(o.nights)&&r.arr)meta.push(zNights(o)+', Rückfahrt ab '+stamp(zDep(o,r.arr)));
  h+='<div class="st '+t+'" id="st-'+s.key+'" data-idx="'+i+'"><div class="stl"><span class="stdot">'+stIco(t)+'</span><span class="stt"><span class="stk">'+(i+1)+' · '+esc(lab)+'</span><b class="stn'+(o.lat==null&&!o.name?' open':'')+'">'+esc(o.name||'Ort wählen')+'</b>'+(meta.length?'<span class="stm">'+esc(meta.join(' · '))+'</span>':'')+'</span></div>';
  h+='<div class="stbody">';
  if(s.k==='via')h+='<div class="sttypes" role="group" aria-label="Art des Stopps">'+Object.keys(VT).map(function(k){return '<button type="button" data-settype="'+k+'" aria-pressed="'+(o.type===k)+'" class="stty '+k+'">'+stIco(k)+'<span>'+esc(VT[k].split(' / ')[0])+'</span></button>';}).join('')+'</div>';
  h+='<label for="'+id+'-name">'+(o.type==='hinweis'?'Ort oder Bezeichnung':'Ort suchen')+'</label><div class="line"><input type="text" id="'+id+'-name" data-f="name" value="'+esc(o.name)+'" placeholder="'+(s.k==='start'?'Ort oder Straße, z. B. Hauptstraße 1, Hanau':s.k==='ziel'?'Zielort oder Adresse':o.type==='hinweis'?'z. B. Grenze Österreich':'Ort, Rastplatz oder Straße')+'"><button type="button" data-act="search">Suchen</button></div>';
  if(s.k==='via'&&o.type!=='hinweis')h+='<button type="button" class="linkbtn" data-act="near">'+(o.type==='tanken'?'Tankstellen in der Nähe suchen ('+esc(netzName())+' zuerst)':'Rastplätze in der Nähe suchen')+'</button>';
  h+='<div class="res"></div>'+(o.lat!=null?'<p class="small stpos">'+statusOf(o)+'</p>':'');
  h+='<div class="ex">';
  if(i>0)h+='<div><label for="'+id+'-leg">km ab Station davor</label><input type="number" min="0" step="any" inputmode="decimal" id="'+id+'-leg" data-f="leg" value="'+(num(T().legKm[i-1])?Math.round(num(T().legKm[i-1])*10)/10:'')+'"></div>';
  if((s.k==='via'&&o.type==='aufenthalt')||(s.k==='ziel'&&T()===S))h+=zielFields(s,id,r);
  else if(s.k==='via'&&o.type!=='hinweis')h+='<div class="stepf"><label for="'+id+'-dwell">Aufenthalt (Min.)</label><div class="stepper"><button type="button" class="stb" data-sd="-5" data-for="'+id+'-dwell" aria-label="Aufenthalt verringern">−</button><input type="number" min="0" max="600" step="5" inputmode="numeric" id="'+id+'-dwell" data-f="dwell" value="'+num(o.dwell)+'"><button type="button" class="stb" data-sd="5" data-for="'+id+'-dwell" aria-label="Aufenthalt erhöhen">+</button></div></div>';
  h+='</div>';
  h+='<details class="stmore"'+(o.addr||o.note?' open':'')+'><summary>Adresse und Notiz</summary><div style="margin-top:8px"><label for="'+id+'-addr">Adresse</label><input type="text" id="'+id+'-addr" data-f="addr" value="'+esc(o.addr||'')+'" placeholder="Straße, PLZ Ort"></div>';
  h+='<div style="margin-top:8px"><label for="'+id+'-note">'+(o.type==='hinweis'?'Hinweis (z. B. GO-Box einschalten)':'Notiz (Zufahrt, Stellplätze, Funkkanal)')+'</label><input type="text" id="'+id+'-note" data-f="note" value="'+esc(o.note||'')+'"></div></details>';
  h+=(pick?'<div class="stmap">'+mapBox(s.key,true,'Karte '+lab)+'<span class="small">Tippen in die Karte setzt den Ort.</span></div>':'');
  if(s.k==='via')h+='<div class="stact"><button type="button" class="mini" data-act="up" aria-label="Nach oben">↑</button><button type="button" class="mini" data-act="down" aria-label="Nach unten">↓</button><span class="sp"></span><button type="button" class="mini danger" data-act="del">Stopp löschen</button></div>';
  h+='</div></div>';
 });
 h+='<button type="button" class="stadd" id="addstop">'+'<span class="stins">+</span>Stopp hinzufügen</button>'+(T()===S?'<button type="button" class="stadd" data-act="zadd" id="addziel"><span class="stins">+</span>Weiteres Ziel nach dem Ziel anhängen</button><p class="small mute" style="margin:4px 2px">Für die Fahrt vor Ort: Das bisherige Ziel wird zum „Ziel mit Übernachtung“, danach geht es zum neuen Ziel weiter. Vom letzten Ziel startet die Rückfahrt.</p>':'');
 $('stations').innerHTML=h;
 ensureMapsSoon();
}
/* Auswahl der Stopp-Art */
function stPick(cb){var sh=$('stsheet');if(!sh){sh=document.createElement('div');sh.id='stsheet';sh.className='sheetbg';sh.hidden=true;document.body.appendChild(sh);
  sh.addEventListener('click',function(e){var b=e.target.closest('[data-pt]');if(b||e.target===sh||e.target.closest('.shx')){sh.hidden=true;var f=sh._cb;sh._cb=null;if(b&&f)f(b.dataset.pt);}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sh.hidden)sh.hidden=true;});}
 sh.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="Stopp einfügen"><div class="shh"><b>Welcher Stopp?</b><button type="button" class="shx mini" aria-label="Schließen">✕</button></div><div class="shgrid">'+Object.keys(VT).map(function(k){return '<button type="button" class="shopt stty '+k+'" data-pt="'+k+'">'+stIco(k)+'<b>'+esc(VT[k])+'</b><span>'+esc(STD[k])+'</span></button>';}).join('')+'</div></div>';
 sh._cb=cb;sh.hidden=false;var f0=sh.querySelector('[data-pt]');if(f0)f0.focus();}
function stOf(t){var r=t.closest('.st');return r?stationList()[+r.dataset.idx]:null;}
function geoChanged(){T().route=null;S.teamRoutes={};}
$('stations').addEventListener('input',UI(function(e){
 var t=e.target,f=t.dataset.f,s=stOf(t);if(!f||!s)return;var i=+t.closest('.st').dataset.idx;
 if(f==='name'||f==='note'||f==='addr'){s.o[f]=t.value;if(f==='name'){var hn=t.closest('.st').querySelector('.stn');if(hn){hn.textContent=t.value||'Ort wählen';hn.classList.toggle('open',!t.value);}}if(T()!==S&&s.k!=='via'&&f!=='note')S.rueck[s.k+'Own']=true;touchT('strecke');renderRoadbookSoon();return;}
 if(f==='leg'){T().legKm[i-1]=num(t.value);geoChanged();touchT('strecke','route');renderRoadbookSoon();return;}
 if(f==='dwell'){s.o.dwell=num(t.value);touchT('strecke');renderRoadbookSoon();return;}
 if(f==='nights'){s.o.nights=Math.max(s.k==='ziel'?0:1,Math.min(30,Math.round(num(t.value))));touchT('strecke');renderRoadbookSoon();return;}
 if(f==='dep'){s.o.dep=t.value;touchT('strecke');renderRoadbookSoon();return;}
}));
$('stations').addEventListener('change',UI(function(e){
 var t=e.target,s=stOf(t);if(!s||t.dataset.f!=='type')return;
 s.o.type=t.value;s.o.dwell=t.value==='hinweis'?0:(num(s.o.dwell)||(t.value==='pause'?dwellDef():30));touchT('strecke');keepFocus(drawStations);drawTeams();renderRoadbook();
}));
$('stations').addEventListener('keydown',UI(function(e){if(e.key==='Enter'&&e.target.dataset.f==='name'){e.preventDefault();searchStation(stOf(e.target),false);}}));
function setPoint(s,lat,lon,name){
 if(C.on&&C.role!=='planer')return;
 s.o.lat=Math.round(lat*1e6)/1e6;s.o.lon=Math.round(lon*1e6)/1e6;if(name!=null)s.o.name=name;else if(!s.o.name)s.o.name='Gewählter Punkt';if(T()!==S&&s.k!=='via')S.rueck[s.k+'Own']=true;
 geoChanged();touchT('strecke','route');drawStations();drawTeams();renderRoadbook();scheduleRoute();
}
$('stations').addEventListener('click',UI(function(e){
 var t=e.target;var ad=t.closest('#addstop');if(ad){var trip=uiT();stPick(function(k){withTrip(trip,function(){addVia(k);});});return;}
 var ins=t.closest('[data-ins]');if(ins){var trip2=uiT(),ix=+ins.dataset.ins;stPick(function(k){withTrip(trip2,function(){insertAfter(ix,k);});});return;}
 var s=stOf(t);if(!s)return;
 var stb=t.closest('[data-settype]');if(stb&&s.k==='via'){var nt=stb.dataset.settype;if(nt===s.o.type)return;s.o.type=nt;s.o.dwell=nt==='hinweis'?0:(num(s.o.dwell)||(nt==='pause'?dwellDef():30));touchT('strecke');keepFocus(drawStations);drawTeams();renderRoadbook();return;}
 var hb=t.closest('[data-hit]');if(hb){var d=hb.closest('.res')._hits[+hb.dataset.hit];if(d.addr)s.o.addr=d.addr;setPoint(s,d.lat,d.lon,d.name);return;}
 if(t.dataset.zoom){if(C.on&&C.role!=='planer')return;var v=stView(s);s.o.z=Math.max(5,Math.min(tsrc().max,v.z+(+t.dataset.zoom)));touchT('strecke');ensureMaps();return;}
 if(t.dataset.pick){if(C.on&&C.role!=='planer')return;var c=M[s.key];if(!c||!c.view)return;var r=t.getBoundingClientRect(),v2=c.view,cc=px(v2.lat,v2.lon,v2.z);
  var q=ll(cc[0]-v2.w/2+(e.clientX-r.left)/r.width*v2.w,cc[1]-v2.h/2+(e.clientY-r.top)/r.height*v2.h,v2.z);setPoint(s,q[0],q[1],null);return;}
 var ab=t.closest('[data-act]'),a=ab&&ab.dataset.act;if(!a)return;
 if(a==='search'){searchStation(s,false);return;}
 if(a==='near'){searchStation(s,true);return;}
 if(a==='insafter'){insertAfter(+t.closest('.st').dataset.idx);return;}
 if(zielAct(a,s))return;
 var v3=T().vias,j=s.i;
 if(a==='del'){var key=s.key;v3.splice(j,1);T().legKm.splice(j,2,num(T().legKm[j])+num(T().legKm[j+1]));S.teams.forEach(function(tm){if(tm.ab===key)tm.ab='';});touch('fahrzeuge');}
 else{var k=j+(a==='up'?-1:1);if(k<0||k>=v3.length)return;var tmp=v3[j];v3[j]=v3[k];v3[k]=tmp;T().legKm=[];}
 geoChanged();touchT('strecke','route');drawStations();drawTeams();renderRoadbook();
}));
async function searchStation(s,near){
 if(!s)return;var q=(s.o.name||'').trim(),idx=stationList().findIndex(function(x){return x.key===s.key;}),box=$('stations').querySelectorAll('.res')[idx];if(!box)return;
 if(near){
  if(s.o.lat==null){box.textContent='Zuerst einen Ort suchen und wählen (z. B. Loosdorf). Dann zeigt dieser Knopf die Rastplätze im Umkreis von 20 km.';return;}
  var c0=[s.o.lat,s.o.lon];box.textContent='Suche Rastplätze in OpenStreetMap …';
  try{var rn=await nearbyRest(c0,20000);if(!rn.length){box.textContent='Im Umkreis von 20 km sind in OpenStreetMap keine Rastplätze eingetragen.';return;}box._hits=rn;box.innerHTML=hitsHtml(rn,c0);}
  catch(e){box.innerHTML='<span class="err small">'+esc(netMsg(e))+'</span>';}
  return;}
 if(!q)return;
 var cc=parseCoord(q);if(cc){setPoint(s,cc[0],cc[1],'Punkt '+cc[0].toFixed(4)+', '+cc[1].toFixed(4));return;}
 var st=stationList(),prev=null;for(var k=idx-1;k>=0;k--){if(st[k].o.lat!=null){prev=[st[k].o.lat,st[k].o.lon];break;}}
 var c=s.o.lat!=null?[s.o.lat,s.o.lon]:prev;
 box.textContent='Suche …';
 try{var country=(T()===S?s.k==='ziel':s.k==='start')?routeCountry():'';
  var r=await placeSearch(q,c,country);
  if((s.o.name||'').trim()!==q)return;
  if(!r.length){box.textContent='Kein Treffer. Mit Ort ergänzen (z. B. „Hauptstraße 5, Loosdorf“) oder erst den Ort suchen und dann „Rastplätze in der Nähe“ nutzen.';return;}
  box._hits=r;box.innerHTML=hitsHtml(r,c);
 }catch(e){box.innerHTML='<span class="err small">'+esc(netMsg(e))+'</span>';}
}
function newVia(type){return{id:rid(),type:type,name:'',lat:null,lon:null,dwell:type==='pause'?dwellDef():type==='hinweis'?0:30,note:'',addr:''};}
function focusStation(v){var el=$('st-'+(UITRIP?'r':'')+'v'+v.id);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});var inp=el.querySelector('input[data-f="name"]');if(inp)inp.focus({preventScroll:true});}}
function addVia(type){var v=newVia(type);T().vias.push(v);T().legKm.splice(T().legKm.length-1,0,0);geoChanged();touchT('strecke','route');drawStations();drawTeams();renderRoadbook();focusStation(v);}
function insertAfter(idx,type){var v=newVia(type||'pause');fixLeg();var leg=num(T().legKm[idx]);T().vias.splice(idx,0,v);T().legKm.splice(idx,1,Math.round(leg/2*10)/10,Math.round(leg/2*10)/10);geoChanged();touchT('strecke','route');drawStations();drawTeams();renderRoadbook();focusStation(v);}
$('addpause').addEventListener('click',UI(function(){addVia('pause');}));
$('addtanken').addEventListener('click',UI(function(){addVia('tanken');}));
$('addhalt').addEventListener('click',UI(function(){addVia('halt');}));
$('addhinweis').addEventListener('click',UI(function(){addVia('hinweis');}));

/* ---------- Route ---------- */
var rTimer=null;
function scheduleRoute(){clearTimeout(rTimer);if(netBlocked)return;if(stationList().some(function(s){return s.o.lat==null;}))return;rTimer=setTimeout(UI(function(){runRoute();}),1200);}
function rmsg(html,cls){var m=$('rmsg');m.className='small '+(cls||'');m.innerHTML=html;}
async function computeRoute(){
 var TR=T(),st=stationList(),miss=st.filter(function(s){return s.o.lat==null;});
 if(miss.length)throw new Error('Bitte für jede Station einen Ort wählen: '+miss.map(function(s){return (st.indexOf(s)+1)+' '+label(s);}).join(', ')+'.');
 var r=await route2(st.map(function(s){return[s.o.lat,s.o.lon];}));
 TR.route={pts:r.pts,cum:r.cum,profile:r.profile,why:r.why};
 TR.legKm=r.legs.map(function(x){return Math.round(x*10)/10;});
 var tr={},fails=0;
 if(TR!==S)return 0;
 for(var i=0;i<S.teams.length;i++){var t=S.teams[i];if(!t.ab||!t.ziel||t.ziel.lat==null)continue;var a=st.find(function(s){return s.key===t.ab;});if(!a||a.o.lat==null)continue;
  try{var q=await route2([[a.o.lat,a.o.lon],[t.ziel.lat,t.ziel.lon]]);tr[t.id]={pts:q.pts,cum:q.cum,km:Math.round(q.legs[0]*10)/10,profile:q.profile};}catch(e){fails++;}}
 S.teamRoutes=tr;return fails;
}
async function runRoute(){
 if(busy||(C.on&&C.role!=='planer'))return;busy=true;$('btnRoute').disabled=true;
 var isR=T()!==S;try{rmsg('Route wird berechnet …');var f=await computeRoute();if(isR)touch('rueck');else touch('strecke','route');drawStations();drawTeams();renderRoadbook();
  rmsg('<span class="ok">Route berechnet.</span>'+(f?' '+f+' Team-Weiterfahrten ließen sich nicht berechnen.':''));
 }catch(e){rmsg(esc(/^Bitte/.test(e.message)?e.message:netMsg(e)),'err');}
 busy=false;$('btnRoute').disabled=false;
}
$('btnRoute').addEventListener('click',UI(function(){runRoute();}));

/* Tankpool-Bevorzugung bei der Suche „Tankstellen in der Nähe“ */
function netzName(){return 'Tankpool';}
function netzRx(){return 'tank[ -]?pool';}
function isNetz(t){var rx=new RegExp(netzRx(),'i');return ['brand','name','operator','network'].some(function(k){return t[k]&&rx.test(t[k]);});}

/* Teams wurden entfernt; leere Funktionen halten bestehende Aufrufe gültig */
function teamById(){return null;}
function drawTeams(){drawFz();}

/* ---------- Mitfahrerliste und Tourauswahl ---------- */
var TOURS={'Albanien':['Tour 1'],'Bulgarien':['Montana','Pleven','Plovdiv','Rozino','Warna'],'Moldawien':['Nord 1','Nord 2','Nord 3','Nord 4','Süd 1','Süd 2','Süd 3'],'Rumänien Ost':['Bacau Ost','Bacau Roman','Bacau West','Campulung','Dumbraveni','Iasi','Miercurea Ciuc','Sfantu Gheorghe','Sibiu'],'Rumänien West':['Alba Ilulia - Deva','Buzias/Targu Mures','Drobeta','Petrosani','Sacueni','Satu Mare']};
function mfTours(){var r=regionOf();return r?mfToursOf(r):[];}
function drawTourSel(){var el=$('tour');if(!el)return;var r=regionOf(),T=mfTours();
 if(!r){el.innerHTML='<option value="">– erst Region wählen –</option>';el.disabled=true;return;}
 el.disabled=false;el.innerHTML='<option value="">– bitte wählen –</option>'+T.map(function(t){return '<option value="'+esc(t)+'"'+(S.tour===t?' selected':'')+'>'+esc(tourDisplay(t))+'</option>';}).join('')+'<option value="*"'+(S.tour==='*'?' selected':'')+'>Alle Touren der Region</option>';
 el.value=S.tour||'';drawOhneFz();}
var fzClrAsk=false;
function fzTourPeople(){var M=S.mf,r=regionOf(),t=S.tour;if(!M||!M.p||!r)return [];return M.p.filter(function(p){return p.l===r&&p.st!=='offen'&&tourIn(p.t);});}
function fzPers(n){var k=mfKey(n);return fzTourPeople().find(function(p){return mfKey(p.n)===k;})||null;}
function fzUsed(){var u={};fzRows().forEach(function(x){[x.o.leiter].concat(splitNames(x.o.crew)).forEach(function(n){if(n)u[mfKey(n)]=1;});});return u;}
function fzFree(){var u=fzUsed();return fzTourPeople().filter(function(p){return !u[mfKey(p.n)];});}
function fzPersOpts(cur,typ){var free=fzFree().slice().sort(function(a,b){var ka=typ==='lkw'?(mfKind(a.f)==='lkw'?0:1):(mfKind(a.f)==='tl'?0:1),kb=typ==='lkw'?(mfKind(b.f)==='lkw'?0:1):(mfKind(b.f)==='tl'?0:1);return ka-kb||a.n.localeCompare(b.n,'de');});
 return '<option value="">– auswählen –</option>'+(cur?'<option value="'+esc(cur)+'" selected>'+esc(cur)+'</option>':'')+free.map(function(p){return '<option value="'+esc(p.n)+'">'+esc(p.n)+' ('+esc(p.f)+')</option>';}).join('')+'<option value="__own">Anderen Namen eintippen …</option>';}
function fzSyncOhne(){if(fzTourPeople().length)S.ohneFz=fzFree().map(function(p){return p.n;});}
function drawOhneFz(){var e=$('ohnefz');if(!e)return;var TP=fzTourPeople();
 if(!TP.length){e.innerHTML=(S.ohneFz||[]).length?'<p class="small"><b>Ohne Fahrzeugzuordnung:</b> '+esc(S.ohneFz.join(', '))+'</p>':'';return;}
 var F=fzFree(),R=fzRows();fzSyncOhne();
 e.innerHTML='<div class="ohnebox"><div class="ohneh"><span class="stdot">'+i2('users')+'</span><span class="stt"><b class="stn">'+(F.length?plural(F.length,'Person','Personen')+' noch ohne Fahrzeug':'Alle Personen der Tour sind eingeteilt')+'</b><span class="stm">'+plural(TP.length,'Person','Personen')+' in '+esc(S.tour==='*'?'allen Touren':'Tour '+S.tour)+' laut Mitfahrerliste</span></span></div>'
  +(F.length&&R.length?F.sort(function(a,b){return mfRank(a.f)-mfRank(b.f)||a.n.localeCompare(b.n,'de');}).map(function(p){return '<div class="ohner"><span class="mfn"><b>'+esc(p.n)+'</b><span class="mfx"><span class="mfb mfb-'+mfKind(p.f)+'">'+esc(p.f)+'</span>'+(p.cs?'<span class="mfclub cl-'+esc(p.ct||'x')+'">'+esc(p.cs)+'</span>':'')+'</span></span><select data-ohne="'+esc(p.n)+'" aria-label="'+esc(p.n)+' einem Fahrzeug zuordnen"><option value="">Zuordnen zu …</option>'+R.map(function(x){return '<option value="'+x.t+'|'+x.i+'">'+esc((x.o.ruf||x.lab)+(x.o.kz?' · '+x.o.kz.split(' + ')[0]:''))+'</option>';}).join('')+'</select></div>';}).join(''):(F.length?'<p class="small">Lege zuerst Fahrzeuge an.</p>':''))+'</div>';}
function fzAssign(n,t,i,asLeiter){var o=S.fz[t][i];if(!o)return;if(asLeiter||!o.leiter)o.leiter=n;else{var c=splitNames(o.crew);if(c.indexOf(n)<0)c.push(n);o.crew=c.join(', ');}fzSyncOhne();touch('fahrzeuge');drawFz();drawOhneFz();renderRoadbookSoon();}
$('ohnefz').addEventListener('change',function(e){var s2=e.target;if(!s2.dataset.ohne||!s2.value)return;var a=s2.value.split('|');fzAssign(s2.dataset.ohne,a[0],+a[1]);toast(s2.dataset.ohne+' eingeteilt.');});
$('fzedit').addEventListener('change',function(e){var t=e.target,tr=t.closest('[data-t]');if(!tr)return;var o=S.fz[tr.dataset.t][+tr.dataset.i];if(!o)return;
 if(t.value==='__own'){var inp=document.createElement('input');inp.placeholder='Name';inp.className='crown';t.replaceWith(inp);inp.focus();var done=false,commit=function(){if(done)return;done=true;var v=inp.value.trim();if(v){if(t.dataset.f==='leiter')o.leiter=v;else{var c=splitNames(o.crew);c.push(v);o.crew=c.join(', ');}touch('fahrzeuge');}fzSyncOhne();drawFz();drawOhneFz();renderRoadbookSoon();};
  inp.addEventListener('keydown',function(k){if(k.key==='Enter'){k.preventDefault();commit();}if(k.key==='Escape'){inp.value='';commit();}});inp.addEventListener('blur',commit);e.stopImmediatePropagation();return;}
 if(t.dataset.cradd&&t.value){var c=splitNames(o.crew);if(c.indexOf(t.value)<0)c.push(t.value);o.crew=c.join(', ');fzSyncOhne();touch('fahrzeuge');drawFz();drawOhneFz();renderRoadbookSoon();e.stopImmediatePropagation();return;}
 if(t.dataset.f==='leiter'&&t.tagName==='SELECT'){o.leiter=t.value;fzSyncOhne();touch('fahrzeuge');drawFz();drawOhneFz();renderRoadbookSoon();e.stopImmediatePropagation();}},true);
$('fzedit').addEventListener('click',function(e){var b=e.target.closest('[data-crdel]');if(!b)return;var tr=b.closest('[data-t]'),o=S.fz[tr.dataset.t][+tr.dataset.i];o.crew=splitNames(o.crew).filter(function(n){return n!==b.dataset.crdel;}).join(', ');fzSyncOhne();touch('fahrzeuge');drawFz();drawOhneFz();renderRoadbookSoon();},true);
/* Tourwahl übernimmt nur Fahrzeuge und Kennzeichen; Personen trägt die Tour selbst ein */
function applyTour(){var r=regionOf(),t=S.tour;if(!r||!t||!S.mf||!S.mf.csv)return null;return mfApply(r,t);}
$('fzClear').addEventListener('click',function(){var b=this;if(!fzClrAsk){fzClrAsk=true;b.textContent='Wirklich alle Namen leeren?';setTimeout(function(){fzClrAsk=false;b.textContent='Alle Namen in der Tabelle leeren';},4000);return;}
 fzClrAsk=false;b.textContent='Alle Namen in der Tabelle leeren';['pkw','lkw','bus'].forEach(function(k){(S.fz[k]||[]).forEach(function(o){if(o){o.leiter='';o.crew='';}});});S.ohneFz=[];touch('fahrzeuge');drawFz();drawOhneFz();drawUnterkunft();renderRoadbook();$('mfmsg').textContent='Tourleitung, Fahrer und Besatzung geleert. Fahrzeuge und Kennzeichen bleiben.';});
$('tour').addEventListener('change',function(){S.tour=this.value;if(!this._keepSel)S.tourSel=[];this._keepSel=false;setTimeout(drawBeitr,0);var res=S.mf?applyTour():null;touch('konvoi','fahrzeuge');fillFields(true);drawFz();drawOhneFz();drawCoverPrev();drawUnterkunft();renderRoadbook();
 if(!res)$('mfmsg').textContent=S.tour?'Tour gewählt. Fahrzeuge und Besatzung bitte von Hand eintragen.':'';
 if(res){var mm=mfAfterApply(res);$('mfmsg').innerHTML='<span class="ok">'+esc((S.tour==='*'?(tourSelL()?'Touren '+tourTxt():'Alle Touren '+regionOf()):'Tour '+S.tour)+': '+mm)+'</span>';toast((S.tour==='*'?(tourSelL()?'Touren '+tourTxt():'Alle Touren'):'Tour '+S.tour)+': '+mm);}});

/* ---------- Mitfahrerbeiträge ---------- */
function bKey(n){return String(n||'').trim().toLowerCase().replace(/\s+/g,' ');}
function bScope(){var r=regionOf(),o=gsGet();return r?r+'|'+(o.m==='sel'&&o.L.length===1?o.L[0]:bTourSel()&&bIncludesTour(o,S.tour)?S.tour:''):'';}
function bVis(e){var r=regionOf();if(!e.s)return true;var p=e.s.split('|');if(!r||p[0]!==r)return false;if(!S.tour||!p[1])return true;return tourIn(p[1]);}
function bList(){return (S.beitrList||[]).filter(bVis);}
var bAll=false,bZ='bar',BZ=[['bar','Bar'],['ueb','Überweisung'],['paypal','PayPal']];
function bZName(z){var f=BZ.find(function(x){return x[0]===z;});return f?f[1]:'';}
function bTourSel(){return !!(regionOf()&&S.tour&&S.tour!=='*');}
function bIncludesTour(o,t){return !t||o.m==='land'||(o.m==='sel'?o.L.includes(t):t===S.tour);}
function bListP(){var r=regionOf(),o=gsGet();return (S.beitrList||[]).filter(function(e){
 if(!e.s)return true;
 var p=e.s.split('|');return !!r&&p[0]===r&&bIncludesTour(o,p[1]);
});}
function bPool(){var r=regionOf(),scope=gsGet(),out=[],seen={},paid={};if(!r)return out;
 (S.beitrList||[]).forEach(function(e){if(e.paid&&(!e.s||e.s.split('|')[0]===r))paid[bKey(e.n)]=1;});
 var add=function(n,t,sub){var k=bKey(n);if(!k||seen[k]||paid[k])return;seen[k]=1;out.push({n:String(n).trim(),t:t||'',sub:sub});};
 var M=S.mf;if(M&&M.p)M.p.forEach(function(p){if(p.l!==r||p.st==='offen')return;if(!bIncludesTour(scope,p.t))return;add(p.n,p.t,[p.t?'Tour '+p.t:'',p.f].filter(Boolean).join(' · '));});
 bListP().forEach(function(e){if(!e.paid){var t=(e.s||'').split('|')[1]||'';add(e.n,t,t?'Tour '+t:'Beitragsliste');}});
 return out.sort(function(a,b){return a.n.localeCompare(b.n,'de');});}
function bRecord(n,choice){
 const r=regionOf();n=String(n||'').trim();
 if(!n||!r||choice.blocked)return null;
 let e=choice.entry;
 if(!e){
  const person=choice.person;
  e={id:rid(),n:person?.n||n,s:person?.t?r+'|'+person.t:bScope(),b:String(bStd()),paid:false,d:'',note:'',z:''};
  S.beitrList.push(e);
 }
 e.paid=true;e.d=e.d||calendarDate();e.z=bZ;touch('beitraege');return e;}
function bPaymentChoice(v){
 const region=regionOf(),key=bKey(v);
 if(!key||!region)return {blocked:'Zahlung bestätigen'};
 const sameArea=(S.beitrList||[]).filter(x=>!x.s||x.s.split('|')[0]===region);
 const entries=sameArea.filter(x=>bKey(x.n)===key);
 const visible=bListP().filter(x=>bKey(x.n)===key);
 const people=(S.mf?.p||[]).filter(x=>x.l===region&&x.st!=='offen');
 const matching=people.filter(x=>bKey(x.n)===key);
 if(visible.length>1||matching.length>1&&matching.filter(x=>bIncludesTour(gsGet(),x.t)).length>1)return {blocked:'Name mehrfach vorhanden',help:'Bitte den richtigen Beitrag unten in der Liste auswählen.'};
 if(visible.length)return visible[0].paid?{blocked:'Bereits bezahlt'}:{entry:visible[0]};
 if(entries.length)return {blocked:'Andere Tour ausgewählt'};
 if(matching.length){
  const scope=gsGet(),selected=matching.filter(x=>bIncludesTour(scope,x.t));
  if(!selected.length)return {blocked:'Andere Tour ausgewählt'};
  return {person:selected[0]};
 }
 if(sameArea.concat(people).some(x=>bKey(x.n).includes(key)))return {blocked:'Vollständigen Namen wählen',help:'Wähle die Person aus den Vorschlägen oder prüfe unten die Beitragsliste.'};
 return {create:true};
}
function bStd(){var v=num(S.beitragStd);return v>0?v:150;}
function bAmt(e){return e&&e.b!==''&&e.b!=null?num(e.b):bStd();}
function eurTxt(v){return (Math.round(v*100)/100).toLocaleString('de-DE',{minimumFractionDigits:0,maximumFractionDigits:2})+' €';}
function beitrSum(L){var paid=0,sum=0,open=0;L.forEach(function(e){if(e.paid){paid++;sum+=bAmt(e);}else open+=bAmt(e);});return{paid:paid,sum:sum,open:open,n:L.length};}
var bDelAsk='';
var bFilter='alle';
var CHK='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function bHead(e){var tp=e.s&&e.s.split('|')[1],amt=eurTxt(bAmt(e));
 return '<span class="stdot pav'+(e.paid?' paid':'')+'">'+(e.paid?CHK:'<b>'+esc(kInit(e.n)||'?')+'</b>')+'</span><span class="stt"><b class="stn">'+esc(e.n||'Name fehlt')+'</b><span class="stm">'+esc(amt)+((S.tour==='*'||!S.tour||bAll)&&tp?' · Tour '+esc(tp):'')+(e.paid&&e.d?' · bezahlt am '+esc(dsh(e.d)):'')+(e.paid&&e.z?' · '+esc(bZName(e.z)):'')+(e.note?' · '+esc(e.note):'')+'</span></span>'
  +'<button type="button" class="bpay'+(e.paid?' on':'')+'" data-bpay="'+e.id+'" aria-pressed="'+!!e.paid+'" aria-label="'+esc(e.n)+(e.paid?' als offen markieren':' als bezahlt markieren')+'">'+(e.paid?CHK+'Bezahlt':'Offen')+'</button>';}
function drawBeitr(keep){var host=$('beitrlist');if(!host)return;var bs=$('beitragStd');if(bs&&document.activeElement!==bs)bs.value=S.beitragStd||'';
 var add=$('beitrAdd'),inp=$('beitrNeu');if(add)add.disabled=!regionOf();if(inp){inp.disabled=!regionOf();inp.placeholder=regionOf()?'Person hinzufügen (Vor- und Nachname)':'Erst unter „Konvoi“ eine Region wählen';}
 if(keep&&host.contains(document.activeElement))return drawBeitrSum();
 const field=$('bQuery'),scopeKey=JSON.stringify([regionOf(),S.tour,gsGet()]);
 if(field.dataset.scope&&field.dataset.scope!==scopeKey)field.value='';
 field.dataset.scope=scopeKey;
 var L=bListP(),query=bKey(field.value),sh=L.filter(function(e){
  return (!query||bKey(e.n).includes(query))&&(bFilter==='alle'||(bFilter==='offen'?!e.paid:e.paid));
 });
 $('bResetQuery').hidden=!query;$('bQueryStatus').hidden=!query;
 $('bQueryStatus').textContent=query?sh.length+' Treffer · Summen für die gesamte Tourauswahl':'';

 document.querySelectorAll('.bflt [data-bfl]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.bfl===bFilter));});
 if(!L.length){host.innerHTML=regionOf()?emptyBox('users','Noch niemand eingetragen','Trag die Mitfahrer von '+esc(regionOf()+(S.tour&&S.tour!=='*'?' – '+S.tour:''))+' ein und hake ab, wer bezahlt hat.','Erste Person eintragen','#beitrNeu'):emptyBox('map','Erst die Tour wählen','Danach trägst du hier die Mitfahrer und ihre Beiträge ein.','Tour wählen','konvoi');drawBeitrSum();return;}
 host.innerHTML=sh.map(function(e){var id='b-'+e.id;
  return '<div class="pcard'+clPre('b'+e.id)+(e.paid?' bpaid':'')+'" data-bid="'+e.id+'"><div class="stl clhd">'+bHead(e)+'</div><div class="stbody"><div class="g">'
  +'<div><label for="'+id+'-n">Name</label><input id="'+id+'-n" data-bf="n" value="'+esc(e.n)+'"></div>'
  +'<div class="stepf"><label for="'+id+'-b">Betrag (€)</label><div class="stepper"><button type="button" class="stb" data-sd="-10" data-for="'+id+'-b" aria-label="Betrag verringern">−</button><input id="'+id+'-b" type="number" min="0" step="1" inputmode="numeric" data-bf="b" value="'+esc(e.b!=null?e.b:'')+'" placeholder="'+esc(String(bStd()))+'"><button type="button" class="stb" data-sd="10" data-for="'+id+'-b" aria-label="Betrag erhöhen">+</button></div></div>'
  +'<div><label for="'+id+'-d">Bezahlt am</label><input id="'+id+'-d" type="date" data-bf="d" value="'+esc(e.d||'')+'"></div>'
  +'<div><label for="'+id+'-note">Bemerkung</label><input id="'+id+'-note" data-bf="note" value="'+esc(e.note||'')+'"></div></div>'
  +'<div class="bzrow"><span class="lbl">Bezahlt per</span><div class="seg bzs" role="group" aria-label="Zahlart">'+BZ.map(function(z){return '<button type="button" data-bzset="'+z[0]+'" aria-pressed="'+(e.z===z[0])+'">'+z[1]+'</button>';}).join('')+'</div></div>'
  +'<div class="stact"><span class="sp"></span><button type="button" class="mini danger" data-bdel2="'+e.id+'">'+(bDelAsk===e.id?'Wirklich löschen?':'Person löschen')+'</button></div></div></div>';}).join('')
  +(sh.length?'':query?'<p class="small">Keine Person in dieser Auswahl gefunden. Prüfe Namen und Filter.</p>':'<p class="ok">'+(bFilter==='offen'?'Alle Beiträge dieser Auswahl sind bezahlt.':'Noch niemand hat bezahlt.')+'</p>');
 drawBeitrSum();}
function drawBeitrSum(){var s0=beitrSum(bListP()),el=$('beitrsum');bScopeUi();if(!el)return;var pct=s0.n?Math.round(s0.paid/s0.n*100):0;
 el.innerHTML=s0.n?'<div class="bprog"><div class="bpt"><b>'+s0.paid+' von '+s0.n+'</b> bezahlt</div><div class="bbar" role="progressbar" aria-valuemin="0" aria-valuemax="'+s0.n+'" aria-valuenow="'+s0.paid+'"><span style="width:'+pct+'%"></span></div><div class="bmo"><span class="ok">erhalten <b>'+eurTxt(s0.sum)+'</b></span><span class="bopen">offen <b>'+eurTxt(s0.open)+'</b></span></div></div>':'<div class="bprog"><div class="bpt">Noch niemand eingetragen</div></div>';}
function bById(id){return (S.beitrList||[]).find(function(x){return x.id===id;});}
$('beitrlist').addEventListener('input',function(e){var t=e.target,tr=t.closest('[data-bid]');if(!tr||!t.dataset.bf)return;var o=bById(tr.dataset.bid);if(!o)return;
 o[t.dataset.bf]=t.value;touch('beitraege');drawBeitrSum();var hd=tr.querySelector('.stl');if(hd)hd.innerHTML=bHead(o);});
$('beitrlist').addEventListener('click',function(e){var pb=e.target.closest('[data-bpay]');if(pb){e.stopPropagation();var o=bById(pb.dataset.bpay);if(!o)return;$('bpaymsg').textContent='';o.paid=!o.paid;if(o.paid&&!o.d)o.d=calendarDate();if(o.paid&&!o.z)o.z=bZ;touch('beitraege');if(bFilter!=='alle'){var c=pb.closest('.pcard');c.classList.toggle('bpaid',o.paid);c.querySelector('.stl').innerHTML=bHead(o);drawBeitrSum();setTimeout(drawBeitr,700);}else drawBeitr();if(navigator.vibrate)try{navigator.vibrate(10);}catch(x){}return;}
 var zb=e.target.closest('[data-bzset]');if(zb){var tr2=zb.closest('[data-bid]'),o2=tr2&&bById(tr2.dataset.bid);if(!o2)return;o2.z=o2.z===zb.dataset.bzset?'':zb.dataset.bzset;if(o2.z&&!o2.paid){o2.paid=true;if(!o2.d)o2.d=calendarDate();}touch('beitraege');drawBeitr();return;}
 var db=e.target.closest('[data-bdel2]'),id=db&&db.dataset.bdel2;if(!id)return;
 if(bDelAsk!==id){bDelAsk=id;drawBeitr();setTimeout(function(){if(bDelAsk===id){bDelAsk='';drawBeitr();}},4000);return;}
 bDelAsk='';S.beitrList=S.beitrList.filter(function(x){return x.id!==id;});touch('beitraege');drawBeitr();});
$('bQuery').addEventListener('input',function(){drawBeitr()});
$('bResetQuery').addEventListener('click',function(){$('bQuery').value='';drawBeitr();$('bQuery').focus()});
$('bPayFold').addEventListener('toggle',function(){if(!this.open)zacHide()});
function bOpenPayment(){
 $('bPayFold').open=true;
 const name=$('bPayName');
 if(name.disabled){$('bPayFold').querySelector('summary').focus();return}
 name.focus({preventScroll:true});name.scrollIntoView({block:'center'});
}
$('beitrOffen').addEventListener('change',function(){drawBeitr();});
document.querySelectorAll('.bflt [data-bfl]').forEach(function(b){b.addEventListener('click',function(){bFilter=b.dataset.bfl;drawBeitr();});});
$('beitragStd').addEventListener('input',function(){S.beitragStd=this.value;touch('beitraege');drawBeitrSum();document.querySelectorAll('#beitrlist .pcard').forEach(function(c){var o=bById(c.dataset.bid);if(o)c.querySelector('.stl').innerHTML=bHead(o);});});
function bScopeUi(){var w=$('bscope');if(!w)return;var on=bTourSel();w.hidden=!on;if(on){w.querySelector('[data-bsc=tour]').textContent='Tour '+tourDisplay(S.tour);w.querySelector('[data-bsc=all]').textContent='Alle Touren '+regionOf();
  w.querySelectorAll('[data-bsc]').forEach(function(b){b.setAttribute('aria-pressed',String((b.dataset.bsc==='all')===bAll));});}
 document.querySelectorAll('#bzq [data-bz]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.bz===bZ));});
 var pi=$('bPayName'),pb=$('bPayOk');if(pi){pi.disabled=!regionOf();pi.placeholder=regionOf()?'Name eintippen …':'Erst unter „Konvoi“ eine Region wählen';}if(pb)bPreview();}
function bEnsureRegion(scope,missingToursOnly){var r=regionOf(),M=S.mf,n=0;if(!r||!M||!M.p)return;if(!S.beitrList)S.beitrList=[];var existingTours=new Set(S.beitrList.map(e=>e.s));M.p.forEach(function(p){if(p.l!==r||p.st==='offen'||!bIncludesTour(scope,p.t)||(missingToursOnly&&existingTours.has(r+'|'+(p.t||''))))return;var k=bKey(p.n);if(!k)return;if(S.beitrList.some(function(e){return bKey(e.n)===k&&(!e.s||e.s.split('|')[0]===r);}))return;S.beitrList.push({id:rid(),n:p.n,s:r+'|'+(p.t||''),b:String(bStd()),paid:false,d:'',note:'',z:''});n++;});if(n)touch('beitraege');}
document.querySelectorAll('#bscope [data-bsc]').forEach(function(b){b.addEventListener('click',function(){gsApply({m:b.dataset.bsc==='all'?'land':'tour',L:[]});});});
document.querySelectorAll('#bzq [data-bz]').forEach(function(b){b.addEventListener('click',function(){bZ=b.dataset.bz;bScopeUi();bPreview();var i=$('bPayName');if(i&&i.value.trim())i.focus();});});
function bPayDone(e){var m=$('bpaymsg');if(m)m.textContent=e?e.n+': '+eurTxt(bAmt(e))+' bezahlt ('+bZName(e.z)+')':'';var i=$('bPayName');if(i){i.value='';delete i.dataset.tour;i.focus();}drawBeitr();bPreview();}
function bPreview(){
 const v=$('bPayName').value.trim(),btn=$('bPayOk'),choice=bPaymentChoice(v);
 btn.disabled=!!choice.blocked;
 btn.textContent=choice.blocked||((choice.create?'Neue Person · ':'')+v+' · '+eurTxt(bAmt(choice.entry))+' · '+bZName(bZ)+(choice.create?' prüfen':' bestätigen'));
 var hint=$('bDateNote');
 if(!hint){hint=document.createElement('small');hint.id='bDateNote';btn.after(hint);}
 hint.hidden=!!choice.blocked&&!choice.help;
 hint.textContent=choice.help||('Zahlungsdatum '+calendarDate().split('-').reverse().join('.')+(S.date&&S.date.slice(0,4)!==calendarDate().slice(0,4)?' · Tourjahr '+S.date.slice(0,4)+' – Datum bitte prüfen.':''));
 return choice;
}
$('bPayName').addEventListener('input',function(){
 var inp=this,q=inp.value.trim().toLowerCase();
 delete inp.dataset.tour;$('bpaymsg').textContent='';bPreview();
 if(!q){zacHide();return;}
 var L=bPool().filter(function(x){return zacMatch(x.n,q);});
 zacOpen(inp,L,'Kein offener Treffer. Bitte den Namen vor der Buchung prüfen.',function(field,x){
   field.value=x.n;field.dataset.tour=x.t||'';bPreview();
 });
});
$('bPayOk').addEventListener('click',function(){
 var i=$('bPayName'),v=i.value.trim();
 const choice=bPreview();if(this.disabled)return;
 zacHide();
 if(choice.create&&!confirm('„'+v+'“ ist noch nicht eingetragen. Als neue Person anlegen und '+eurTxt(bStd())+' per '+bZName(bZ)+' buchen?'))return;
 bPayDone(bRecord(v,choice));
});
function beitrAdd(){var inp=$('beitrNeu'),raw=inp.value.trim();if(!raw||!regionOf())return;
 raw.split(/\s*[;\n]\s*/).filter(Boolean).forEach(function(n){S.beitrList.push({id:rid(),n:n,s:bScope(),b:String(bStd()),paid:false,d:'',note:''});});
 inp.value='';$('bQuery').value='';bFilter='alle';touch('beitraege');drawBeitr();inp.focus();}
$('beitrAdd').addEventListener('click',beitrAdd);
$('beitrNeu').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();beitrAdd();}});

/* ---------- Fahrzeuge, Kontakte, Infos ---------- */
/* Reihung im Konvoi: Pkw und Lkw im Wechsel, beginnend mit einem Pkw; Reisebusse am Ende */
function fzRows(){var by={};FZ.forEach(function(t){var n=Math.max(0,Math.min(60,Math.floor(num(S[t[0]])))),L=by[t[0]]=[];if(!S.fz[t[0]])S.fz[t[0]]=[];for(var i=0;i<n;i++){if(!S.fz[t[0]][i])S.fz[t[0]][i]={ruf:'',kz:'',team:'',leiter:'',crew:''};L.push({t:t[0],lab:t[1]+' '+(i+1),i:i,o:S.fz[t[0]][i]});}});
 var P=by.pkw||[],K=by.lkw||[],out=[];for(var j=0;j<Math.max(P.length,K.length);j++){if(P[j])out.push(P[j]);if(K[j])out.push(K[j]);}
 Object.keys(by).forEach(function(k){if(k!=='pkw'&&k!=='lkw')out=out.concat(by[k]);});return out;}
var FZSVG={
 pkw:'<svg class="fzsvg" viewBox="0 0 64 32" aria-hidden="true"><path d="M4 22.5V8c0-1.9 1.6-3.5 3.5-3.5H44c1.2 0 2.3.5 3.1 1.4l6.6 7.6 4.1 1c1.6.4 2.7 1.8 2.7 3.4v4.6z" fill="#2f6fd6"/><path d="M8 7.8h9.5v6.4H8zM20.5 7.8H30v6.4h-9.5zM33 7.8h8.6v6.4H33zM44.6 7.8h.9c.6 0 1.2.3 1.6.7l5 5.7h-7.5z" fill="#dbe8fb"/><path d="M31.5 7v15" stroke="#1f56b0" stroke-width="1"/><rect x="4" y="17.4" width="56.5" height="1.3" fill="#1f56b0"/><circle cx="15" cy="23.5" r="4.4" fill="#24313f"/><circle cx="15" cy="23.5" r="1.7" fill="#c9d2dc"/><circle cx="49" cy="23.5" r="4.4" fill="#24313f"/><circle cx="49" cy="23.5" r="1.7" fill="#c9d2dc"/></svg>',
 lkw:'<svg class="fzsvg" viewBox="0 0 64 32" aria-hidden="true"><rect x="19" y="4" width="43" height="16" rx="1.5" fill="#1d5c45"/><path d="M3 22.5V12.5c0-1.4.7-2.7 1.9-3.4l4.4-2.7c.6-.4 1.3-.6 2-.6H17v16.7z" fill="#2c7a5d"/><path d="M5.2 12.2l4.4-3.4h4.6v5.2H5.2z" fill="#d8efe5"/><rect x="2" y="21" width="61" height="2.4" fill="#24313f"/><circle cx="9" cy="24.5" r="3.8" fill="#24313f"/><circle cx="9" cy="24.5" r="1.5" fill="#c9d2dc"/><circle cx="44" cy="24.5" r="3.8" fill="#24313f"/><circle cx="44" cy="24.5" r="1.5" fill="#c9d2dc"/><circle cx="53" cy="24.5" r="3.8" fill="#24313f"/><circle cx="53" cy="24.5" r="1.5" fill="#c9d2dc"/><path d="M25 9h31M25 14h31" stroke="#5f9c84" stroke-width="1.2"/></svg>',
 bus:'<svg class="fzsvg" viewBox="0 0 64 32" aria-hidden="true"><path d="M4 22V8.5C4 6 6 4 8.5 4H57c1.7 0 3 1.3 3 3v15z" fill="#f39a2b"/><path d="M8 8h7v6H8zM18 8h7v6h-7zM28 8h7v6h-7zM38 8h7v6h-7zM48 8h7.5v6H48z" fill="#fff3e2"/><rect x="4" y="16.5" width="56" height="1.6" fill="#d97f12"/><circle cx="15" cy="23.5" r="4.3" fill="#24313f"/><circle cx="15" cy="23.5" r="1.7" fill="#c9d2dc"/><circle cx="49" cy="23.5" r="4.3" fill="#24313f"/><circle cx="49" cy="23.5" r="1.7" fill="#c9d2dc"/></svg>'};
function fzCrewN(o){var n=String(o.crew||'').split(',').map(function(x){return x.trim();}).filter(Boolean).length+(String(o.leiter||'').trim()?1:0);return n;}
function fzHead(t,lab,o){var n=fzCrewN(o),sub=[o.ruf,o.leiter].filter(function(x){return String(x||'').trim();}).join(' · ');
 return FZSVG[t]+'<div class="fzinfo"><b>'+esc(lab)+'</b>'+(o.kz?'<span class="fzkz">'+esc(o.kz)+'</span>':'<span class="fzkz none">ohne Kennzeichen</span>')+'<span class="fzsub">'+esc(sub||'Rufname, Fahrer offen')+'</span><span class="fzsub">'+(n?n+(n===1?' Person':' Personen'):'noch niemand')+'</span></div>';}
function fzHeadUpd(el){var t=el.dataset.t,o=(S.fz[t]||[])[+el.dataset.i]||{},h=el.querySelector('.fzhd .fzbox');if(h)h.innerHTML=fzHead(t,el.dataset.lab,o);}
function drawFz(){
 var r=fzRows(),fzTP=fzTourPeople();
 $('fzedit').innerHTML='<div class="fzgrid">'+r.map(function(x){var b=x.t+'-'+x.i;
  return '<div class="fzt fz-'+x.t+'" data-t="'+x.t+'" data-i="'+x.i+'" data-lab="'+esc(x.lab)+'"><div class="fzhd" role="button" tabindex="0" aria-label="'+esc(x.lab)+' bearbeiten"><div class="fzbox">'+fzHead(x.t,x.lab,x.o)+'</div></div>'
   +'<div class="fzbody"><div><label for="fr-'+b+'">Rufname</label><input id="fr-'+b+'" data-f="ruf" value="'+esc(x.o.ruf)+'" placeholder="BUL 1"></div>'
   +'<div><label for="kz-'+b+'">Kennzeichen</label><input class="kz" id="kz-'+b+'" data-f="kz" value="'+esc(x.o.kz)+'" placeholder="HU-AB 123" autocapitalize="characters"></div>'
   +(function(){var TT=regionOf()?(typeof mfToursOf==='function'?mfToursOf(regionOf()):(TOURS[regionOf()]||[])):[];if(!TT.length)return '';if(x.o.tour&&TT.indexOf(x.o.tour)<0)TT=TT.concat([x.o.tour]);return '<div><label for="ft-'+b+'">Tour</label><select id="ft-'+b+'" data-f="tour"><option value="">keine Tour</option>'+TT.map(function(t){return '<option'+(t===x.o.tour?' selected':'')+'>'+esc(t)+'</option>';}).join('')+'</select></div>';})()
   +(fzTP.length?'<div><label for="fl-'+b+'">'+(x.t==='lkw'?'1. Fahrer':'Fahrer / Tourleitung')+'</label><select id="fl-'+b+'" data-f="leiter">'+fzPersOpts(x.o.leiter,x.t)+'</select></div>'
     +'<div class="fzcrew"><label for="fc-'+b+'">'+(x.t==='lkw'?'Weitere Fahrer und Besatzung':'Besatzung')+'</label><div class="crchips">'+splitNames(x.o.crew).map(function(n){var q=fzPers(n);return '<span class="crchip">'+esc(n)+(q&&mfKind(q.f)==='lkw'?' <small>Lkw</small>':'')+'<button type="button" data-crdel="'+esc(n)+'" aria-label="'+esc(n)+' entfernen">×</button></span>';}).join('')+'</div><select id="fc-'+b+'" data-cradd="1">'+'<option value="">+ Person hinzufügen</option>'+fzPersOpts('',x.t).replace(/<option value="">[^<]*<\/option>/,'')+'</select></div>'
    :'<div><label for="fl-'+b+'">Tourleitung / Fahrer</label><input id="fl-'+b+'" data-f="leiter" list="mfpers" value="'+esc(x.o.leiter)+'"></div>'
     +'<div><label for="fc-'+b+'">Besatzung</label><input id="fc-'+b+'" data-f="crew" value="'+esc(x.o.crew)+'" placeholder="Namen, mit Komma getrennt"></div>')
   +'<div class="fzdel"><button type="button" class="mini" data-fzdel="1" aria-label="'+esc(x.lab)+' entfernen">Entfernen</button></div></div></div>';}).join('')
  +['pkw','lkw','bus'].map(function(t){return '<button type="button" class="fzaddt" data-fzadd="'+t+'">'+FZSVG[t]+'<span>+ '+({pkw:'Pkw',lkw:'Lkw',bus:'Reisebus'})[t]+'</span></button>';}).join('')+'</div>'
  +'<datalist id="mfpers">'+(S.mf&&regionOf()?S.mf.p.filter(function(p){return p.l===regionOf()&&tourIn(p.t);}).map(function(p){return '<option value="'+esc(p.n)+'">'+esc(p.f)+'</option>';}).join(''):'')+'</datalist>'
  +(r.length?'':'<p class="mute small" style="margin-top:8px">Noch keine Fahrzeuge. Oben eine Fahrzeugart antippen oder unter „Konvoi“ die Tour wählen.</p>');
}
function fzSet(t){var tr=t.closest('[data-t]');if(!tr||!t.dataset.f)return;var o=S.fz[tr.dataset.t][+tr.dataset.i];o[t.dataset.f]=t.dataset.f==='kz'?t.value.toUpperCase():t.value;touch('fahrzeuge');renderRoadbookSoon();fzHeadUpd(tr);if(t.dataset.f==='leiter'||t.dataset.f==='crew'){clearTimeout(fzSet.t);fzSet.t=setTimeout(function(){fzSyncOhne();drawOhneFz();},600);}}
$('fzedit').addEventListener('input',function(e){if(e.target.tagName!=='SELECT')fzSet(e.target);});
function fzCount(t){return Math.max(0,Math.min(60,Math.floor(num(S[t]))));}
function fzShift(t,i){/* Fahrzeug t/i entfernt: Schlüssel der folgenden Fahrzeuge (Tank, Ladeplan, Abgaben) nachziehen */
 var n=fzCount(t)+1,secs=[],pre=tkPre(),re=new RegExp('^'+pre.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+t+'(\\d+)$');
 var nt={};Object.keys(S.tank||{}).forEach(function(k){var m=re.exec(k);if(!m){nt[k]=S.tank[k];return;}var j=+m[1];secs.push('tank:'+k);if(j<i)nt[k]=S.tank[k];else if(j>i){nt[pre+t+(j-1)]=S.tank[k];secs.push('tank:'+pre+t+(j-1));}});S.tank=nt;
 if(t==='lkw'){var np={};Object.keys(S.paletten||{}).forEach(function(k){var m=/^lkw(\d+)$/.exec(k);if(!m){np[k]=S.paletten[k];return;}var j=+m[1];if(j<i)np[k]=S.paletten[k];else if(j>i)np['lkw'+(j-1)]=S.paletten[k];});S.paletten=np;secs.push('bestand');
  S.abgaben.forEach(function(a){var m=/^lkw(\d+)$/.exec(a.lkw||'');if(!m)return;var j=+m[1];if(j===i){a.lkw='';a.platz='';}else if(j>i)a.lkw='lkw'+(j-1);else return;secs.push('abgabe:'+a.id);});}
 return secs.filter(function(v,k,a){return a.indexOf(v)===k;});}
$('fzedit').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.dataset.fzadd){var t=b.dataset.fzadd;S[t]=String(fzCount(t)+1);touch('konvoi','fahrzeuge');fillFields();drawFz();drawTeams();drawLadeplan&&drawLadeplan();renderRoadbook();
  var rows=$('fzedit').querySelectorAll('.fzt[data-t="'+t+'"]'),last=rows[rows.length-1];if(last){var f=last.querySelector('input');if(f)f.focus();}return;}
 if(b.dataset.fzdel){var tr=b.closest('[data-t]'),t2=tr.dataset.t,i=+tr.dataset.i,o=S.fz[t2][i]||{};
  if(b.dataset.ask!=='1'&&(o.kz||o.ruf||o.leiter||o.crew)){b.dataset.ask='1';b.textContent='Wirklich entfernen?';setTimeout(function(){if(b.isConnected){b.dataset.ask='';b.textContent='Entfernen';}},4000);return;}
  S.fz[t2].splice(i,1);S[t2]=String(Math.max(0,fzCount(t2)-1));var secs=fzShift(t2,i);
  touch.apply(null,['konvoi','fahrzeuge'].concat(secs));fillFields();drawFz();drawTeams();drawLadeplan();drawAbg();drawTank();renderRoadbook();toast('Fahrzeug entfernt.');}});
$('fzedit').addEventListener('change',function(e){if(e.target.tagName==='SELECT')fzSet(e.target);});
var KROLLEN=['Teamleitung','Tourleitung','Ansprechpartner Tour','Konvoileitung','Geschäfts- und Konvoileitung','Notruf (rund um die Uhr)','Medizinisches Personal','Dolmetscher','Funk'];
var KIC={notruf:'M12 3l9.5 17h-19zM12 10v4.5M12 17.5h.01',leitung:'M5 21V4M5 4h11l-2 4 2 4H5',med:'M12 5v14M5 12h14',tour:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M3 21v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 1 0 0-6M21 21v-1a5 5 0 0 0-4-4.9'};
function kKind(k){var r=String(k.rolle||'').toLowerCase();return /notruf|112|notfall/.test(r)?'notruf':/leitung|geschäft/.test(r)&&!/tour|team/.test(r)?'leitung':/med|arzt|sanit/.test(r)?'med':'tour';}
function kInit(n){var p=String(n||'').trim().split(/\s+/).filter(Boolean);return p.length?(p[0][0]+(p.length>1?p[p.length-1][0]:'')).toUpperCase():'';}
var CC={Deutschland:'49',DE:'49',CH:'41',AT:'43',Bulgarien:'359',Albanien:'355',Moldawien:'373','Rumänien':'40','Rumänien Ost':'40','Rumänien West':'40',Ukraine:'380',Polen:'48',Serbien:'381',Ungarn:'36','Österreich':'43',Kroatien:'385',Griechenland:'30','Nordmazedonien':'389',Kosovo:'383','Bosnien und Herzegowina':'387',Montenegro:'382','Slowakei':'421','Slowenien':'386',Tschechien:'420'};
function telIntl(t,cc){var s0=String(t||'').trim(),d=s0.replace(/[^0-9+]/g,'');if(!d)return '';
 if(d[0]==='+')return '+'+d.slice(1).replace(/\+/g,'');if(d.slice(0,2)==='00')return '+'+d.slice(2);
 if(d.length<6)return d;if(d[0]==='0')return '+'+(cc||'49')+d.replace(/^0+/,'');return '+'+(cc||'49')+d;}
function telHref(t,land){return 'tel:'+telIntl(t,land?CC[land]:'');}
var PHI='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
function kHead(k){var kd=kKind(k),ini=kd==='tour'?kInit(k.name):'';
 var ph=kPhoto(k.name);if(ph&&!ini)ini=kInit(k.name);
 return '<span class="stdot kav k-'+kd+(ph?' kph':'')+'">'+(ini?'<b>'+esc(ini)+'</b>':'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+KIC[kd]+'"/></svg>')+(ph?'<img src="'+esc(ph)+'" alt="" loading="lazy" data-imgfail="kph">':'')+'</span><span class="stt"><span class="stk">'+esc(k.rolle||'Ansprechpartner')+'</span><b class="stn'+(k.name?'':' open')+'">'+esc(k.name||'Name fehlt')+'</b><span class="stm">'+esc(k.tel||'Telefon fehlt')+'</span></span>'
  +(k.tel?'<a class="kcall" href="'+esc(telHref(k.tel))+'" aria-label="'+esc((k.name||'Kontakt')+' anrufen')+'">'+PHI+'</a>':'');}
function drawK(){
 $('kedit').innerHTML=S.kontakte.map(function(k,i){
  return '<div class="kcard" data-k="'+i+'"><div class="stl">'+kHead(k)+'</div><div class="stbody"><div class="g">'
   +'<div><label for="kr'+i+'">Rolle</label><input id="kr'+i+'" data-f="rolle" list="krollen" value="'+esc(k.rolle)+'" placeholder="z. B. Teamleitung"></div>'
   +'<div><label for="kn'+i+'">Name</label><input id="kn'+i+'" data-f="name" value="'+esc(k.name)+'" autocomplete="off"></div>'
   +'<div><label for="kt'+i+'">Telefon</label><input id="kt'+i+'" type="tel" data-f="tel" value="'+esc(k.tel)+'" placeholder="+49 …"></div></div>'
   +'<div class="stact"><span class="sp"></span><button type="button" class="mini danger" data-delk="'+i+'">Ansprechpartner löschen</button></div></div></div>';}).join('')
  +'<datalist id="krollen">'+KROLLEN.map(function(r){return '<option value="'+esc(r)+'">';}).join('')+'</datalist>';
}
$('kedit').addEventListener('input',function(e){var t=e.target,w=t.closest('[data-k]');if(!w||!t.dataset.f)return;var k=S.kontakte[+w.dataset.k];k[t.dataset.f]=t.value;touch('konvoi');renderRoadbookSoon();var hd=w.querySelector('.stl');if(hd)hd.innerHTML=kHead(k);});
$('kedit').addEventListener('click',function(e){var b=e.target.closest('[data-delk]'),i=b&&b.dataset.delk;if(i==null)return;S.kontakte.splice(+i,1);touch('konvoi');drawK();renderRoadbook();});
$('addk').addEventListener('click',function(){S.kontakte.push({rolle:'',name:'',tel:''});touch('konvoi');drawK();renderRoadbook();});
function infoMeta(x){var l=String(x.text||'').split(/\n/).filter(function(z){return z.trim();});return l.length?(l.length===1?'1 Zeile':l.length+' Zeilen')+' · '+l[0].replace(/^-\s*/,'').slice(0,70):'Noch kein Text';}
function drawInfos(){
 $('iedit').innerHTML=S.infos.length?S.infos.map(function(x,i){return '<div class="infob" data-info="'+x.id+'"><div class="stl"><span class="stdot idot">'+i2('doc')+'</span><span class="stt"><span class="stk">Infoseite '+(i+1)+'</span><b class="stn" data-iname>'+esc(x.titel||'Ohne Titel')+'</b><span class="stm" data-imeta>'+esc(infoMeta(x))+'</span></span></div>'
  +'<div class="stbody"><label for="it-'+x.id+'">Titel</label><input id="it-'+x.id+'" data-f="titel" value="'+esc(x.titel)+'"><label for="ix-'+x.id+'" style="margin-top:10px">Text</label><textarea id="ix-'+x.id+'" data-f="text">'+esc(x.text)+'</textarea><p class="small">Zeilen mit „- “ am Anfang werden im PDF zu Aufzählungspunkten.</p>'
  +'<div class="stact"><span class="sp"></span><button type="button" class="mini danger" data-act="idel">'+i2('trash')+'Löschen</button></div></div></div>';}).join(''):emptyBox('doc','Noch keine Infoseiten','Packliste, Grenzhinweise und mehr gibt es als fertige Vorlagen.','Vorlagen einfügen','#addinfotpl','addinfotpl');
}
$('iedit').addEventListener('input',function(e){var t=e.target,w=t.closest('[data-info]');if(!w||!t.dataset.f)return;var x=S.infos.find(function(i){return i.id===w.dataset.info;});if(x){x[t.dataset.f]=t.value;touch('konvoi');var n=w.querySelector('[data-iname]'),m=w.querySelector('[data-imeta]');if(n)n.textContent=x.titel||'Ohne Titel';if(m)m.textContent=infoMeta(x);}});
$('iedit').addEventListener('click',function(e){var b=e.target.closest('[data-act="idel"]');if(!b)return;var w=b.closest('[data-info]');S.infos=S.infos.filter(function(i){return i.id!==w.dataset.info;});touch('konvoi');drawInfos();});
$('addinfo').addEventListener('click',function(){S.infos.push({id:rid(),titel:'',text:''});touch('konvoi');drawInfos();});
$('addinfotpl').addEventListener('click',function(){INFOS.forEach(function(x){if(!S.infos.some(function(i){return i.titel===x.titel;}))S.infos.push({id:rid(),titel:x.titel,text:x.text});});touch('konvoi');drawInfos();renderRoadbookSoon();});

/* ---------- Roadbook anzeigen ---------- */
var rbT=null;function renderRoadbookSoon(){clearTimeout(rbT);rbT=setTimeout(renderRoadbook,200);}
function filledFz(x){var o=x.o;return !!(o.ruf||o.kz||o.leiter||o.crew);}
function teamFz(id){return fzRows().filter(function(x){return (x.o.team||'')===id&&filledFz(x);});}
function namedTeams(){return S.teams.filter(function(t){return (t.name||'').trim();});}
function teamGroups(){var rows=fzRows().filter(filledFz);return (rows.length||(S.ohneFz||[]).length)?[{t:null,rows:rows}]:[];}
var OSMI='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/></svg>';
function osmLink(lat,lon,z){return 'https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lon+'#map='+(z||16)+'/'+lat+'/'+lon;}
function tlHtml(st){
 var h='<div class="tl2">';
 st.forEach(function(r){
  var s=r.s,t=vt(s),splits=S.teams.filter(function(tm){return tm.ab===s.key;}),tm=r.i?(isStop(s)?r.arr:r.arr):r.dep;
  if(r.i>0)h+='<div class="tlleg"><span>'+(r.legKm>0?kmf(r.legKm)+' · '+hm(r.legMin):'km offen')+'</span></div>';
  h+='<div class="tlst '+t+'"><span class="stdot">'+stIco(t)+'</span><div class="tlc">'
   +'<div class="tltop"><span class="tltime"><b>'+tfmt.format(tm)+'</b><small>'+dfmt.format(tm)+'</small></span><span class="tln"><span class="stk">'+esc(label(s))+(r.dwell?' · '+dwTxt(r):'')+'</span><b>'+esc(stName(s))+'</b></span></div>'
   +'<div class="tlmeta">'+[r.i&&isStop(s)?'Ankunft '+stamp(r.arr):'',r.i&&!isStop(s)?'Durchfahrt '+stamp(r.arr):'',s.k!=='ziel'&&isStop(s)&&r.i?'Weiter '+tfmt.format(r.dep):'',r.i?kmf(r.km)+' ab Start':''].filter(Boolean).map(esc).join(' · ')+'</div>'
   +(s.o.addr?'<div class="tladdr">'+esc(s.o.addr)+'</div>':'')
   +(s.o.note?'<p class="tlnote">'+esc(s.o.note)+'</p>':'')
   +(isPause(s)&&needCard()?'<span class="split">Fahrerwechsel Lkw: Fahrerkarte des neuen Fahrers stecken</span>':'')
   +(isStop(s)&&s.k!=='ziel'?fpBadge(s.key):'')
   +splits.map(function(tm2){return '<span class="split">Konvoiteilung: '+esc(tm2.name||'Team')+' fährt weiter nach '+esc(tm2.ziel&&tm2.ziel.name||'(Ziel offen)')+'</span>';}).join('')
   +r.warn.map(function(x){return '<span class="wn">'+esc(x)+'</span>';}).join('')
   +(s.o.lat!=null&&isStop(s)&&r.i>0?'<div class="tlnav"><span>Navigieren:</span><a href="https://waze.com/ul?ll='+s.o.lat+','+s.o.lon+'&navigate=yes" target="_blank" rel="noopener">Waze</a><a href="https://www.google.com/maps/dir/?api=1&destination='+s.o.lat+','+s.o.lon+'&travelmode=driving" target="_blank" rel="noopener">Google Maps</a><a href="https://maps.apple.com/?daddr='+s.o.lat+','+s.o.lon+'&dirflg=d" target="_blank" rel="noopener">Apple Karten</a></div>':'')
   +(s.o.lat!=null?'<details class="tlmap"><summary>'+OSMI+'Karte und Koordinaten</summary>'+mapBox(s.key,false,'Karte '+label(s))+'<div class="small">'+s.o.lat.toFixed(5)+', '+s.o.lon.toFixed(5)+' · <a href="'+osmLink(s.o.lat,s.o.lon)+'" target="_blank" rel="noopener">In OpenStreetMap öffnen</a></div></details>':'')
   +'</div></div>';
 });
 return h+'</div>';
}
function renderRoadbook(){if(rueckSync())touch('rueck');withTrip(null,renderRoadbook0);renderRueck();if(UITRIP&&typeof rkFill==='function')rkFill();}
function renderRueck(){var el=$('orueck');if(!el)return;if(!rueckOn()){el.innerHTML='';rbNav();return;}
 withTrip(S.rueck,function(){var R=sched(),st=R.rows,last=st[st.length-1],RR=S.rueck,h='<h3 class="rbh">Rückfahrt</h3><div class="rbroute">'+esc(stName(st[0].s))+' → '+esc(stName(last.s))+'</div>';
  if(!(R.total>0)){el.innerHTML=h+'<div class="rkleer"><span>Die Rückfahrt ist noch nicht geplant.</span><button type="button" class="mini" data-open="strecke">Rückfahrt planen</button></div>';return;}
  if(!RR.date)h+='<div class="info">Noch kein Abfahrtsdatum für die Rückfahrt. Die Zeiten gelten vorläufig ab dem Abfahrtstag der Hinfahrt.</div>';
  if(T().route&&T().route.profile==='car')h+='<div class="note">Die Rückfahrt ist als Pkw-Route berechnet, Lkw-Beschränkungen sind nicht berücksichtigt.</div>';
  h+='<div class="sum rbsum"><div><b>'+kmf(R.total)+'</b><span>Strecke</span></div><div><b>'+hm(R.drive)+'</b><span>Fahrzeit</span></div><div><b>'+tfmt.format(st[0].dep)+'</b><span>Abfahrt '+dfmt.format(st[0].dep)+'</span></div><div><b>'+(R.total>0?tfmt.format(last.arr):'–')+'</b><span>Ankunft'+(R.total>0?' '+dfmt.format(last.arr):'')+'</span></div></div>';
  if(st.filter(function(r){return r.s.o.lat!=null;}).length>1)h+='<details class="tlmap ov"><summary>'+OSMI+'Übersichtskarte</summary>'+mapBox('rov',false,'Übersichtskarte der Rückfahrt')+'</details>';
  h+=tlHtml(st);el.innerHTML=h;});rbNav();}
function renderRoadbook0(){
 var R=sched(),notes='',st=R.rows;
 if(!S.date)notes+='<div class="info">Noch kein Abfahrtsdatum eingetragen. Die Zeiten gelten vorläufig ab heute'+(S.time?'':', 06:00 Uhr')+'.</div>';
 if(!(R.total>0))notes+='<div class="note">Noch keine Strecke. In der Planung Ziel suchen und „Route berechnen“ wählen, oder Kilometer je Etappe eintragen.</div>';
 if(T().route&&T().route.profile==='car')notes+='<div class="note">Die Route ist eine Pkw-Route, Lkw-Routing war nicht möglich ('+esc(T().route.why||'unbekannter Grund')+'). Lkw-Beschränkungen sind nicht berücksichtigt.</div>';
 if(!T().route&&R.total>0)notes+='<div class="note">Kilometer stammen aus der Eingabe, nicht aus einer berechneten Route. Karten zeigen deshalb keine Streckenlinie.</div>';
 var inf=[MEDTXT];if(needCard())inf.push(CARDTXT);
 notes+='<details class="info rbinf"><summary>Wichtige Hinweise für alle ('+inf.length+')</summary>'+inf.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'</details>';
 $('notes').innerHTML=notes;
 var last=st[st.length-1],nl=num(S.lkw),fzN=nl+num(S.pkw)+num(S.bus);
 $('rbroute').innerHTML=(T().start.name||T().ziel.name)?esc(T().start.name||'Start')+' → '+esc(T().ziel.name||'Ziel offen')+'<span>Abfahrt '+esc(stamp(st[0].dep))+'</span>':'';
 $('sum').innerHTML='<div><b>'+kmf(R.total)+'</b><span>Strecke</span></div><div><b>'+hm(R.drive)+'</b><span>Fahrzeit</span></div><div><b>'+hm(R.stand)+'</b><span>Standzeit</span></div>'
  +'<div><b>'+(R.total>0?tfmt.format(last.arr):'–')+'</b><span>Ankunft'+(R.total>0?' '+dfmt.format(last.arr):'')+'</span></div><div><b>'+R.wc+'</b><span>Pausen</span></div>'
  +(fzN?'<div><b>'+fzN+'</b><span>Fahrzeuge'+(nl&&num(S.fahrer)?', '+nl*num(S.fahrer)+' Lkw-Fahrer':'')+'</span></div>':'');
 var ks=S.kontakte.filter(function(k){return k.name||k.tel;});
 $('okontakt').innerHTML=ks.length?'<h3 class="rbh">Ansprechpartner</h3><div class="rbk">'+ks.map(function(k){return '<div class="rbkc">'+kHead(k)+'</div>';}).join('')+'</div>':'';
 var groups=teamGroups();
 $('oteams').innerHTML=groups.length?'<h3 class="rbh">Fahrzeuge</h3>'+groups.map(function(g){var t=g.t;
  return (t?'<p class="small">'+(t.ab?'Konvoiteilung, weiter nach '+esc(t.ziel&&t.ziel.name||'(Ziel offen)'):'bis '+esc(T().ziel.name||'Ziel'))+'</p>':'')
   +(g.rows.length?'<div class="rbfz">'+g.rows.map(function(x){var crew=splitNames(x.o.crew);return '<div class="rbfzc"><div class="rbfzh">'+FZSVG[x.t]+'<div><b>'+esc(x.o.ruf||x.lab)+'</b>'+(x.o.kz?'<span class="fzkz">'+esc(x.o.kz)+'</span>':'<span class="small">ohne Kennzeichen</span>')+'</div></div>'+(x.o.leiter?'<div class="small"><b>'+esc(x.o.leiter)+'</b></div>':'')+(crew.length?'<div class="small">'+esc(crew.join(', '))+'</div>':'')+'</div>';}).join('')+'</div>':'<span class="small">Noch keine Fahrzeuge zugeordnet.</span>');}).join('')+((S.ohneFz||[]).length?'<p class="small">Ohne Fahrzeugzuordnung: '+esc(S.ohneFz.join(', '))+'</p>':''):'';
 $('oov').innerHTML=(stationList().filter(function(s){return s.o.lat!=null;}).length>1)?'<details class="tlmap ov"><summary>'+OSMI+'Übersichtskarte</summary>'+mapBox('ov',false,'Übersichtskarte der Route')+'</details>':'';
 $("tline").innerHTML=tlHtml(st);$('tlh').textContent=rueckOn()?'Hinfahrt':'Zeitplan';
 $('obranch').innerHTML=R.branches.length?'<h3>Weiterfahrt der Teams</h3>'+R.branches.map(function(b){var t=b.team;
  return '<div class="team" style="border-left-color:'+esc(t.farbe)+'"><div class="two"><div><b>'+esc(t.name||'Team')+'</b><div class="times"><span>Ab</span><b>'+esc(stName(b.row.s))+', '+stamp(b.row.dep)+'</b><span>Nach</span><b>'+esc(t.ziel&&t.ziel.name||'(Ziel offen)')+'</b><span>Strecke</span><b>'+(b.km?kmf(b.km)+' · '+hm(b.min):'noch nicht berechnet')+'</b>'+(b.km?'<span>Ankunft</span><b>'+stamp(b.arr)+'</b>':'')+'</div>'
   +(t.hinweis?'<p style="margin:6px 0 0">'+esc(t.hinweis)+'</p>':'')+'</div><div>'+(S.teamRoutes[t.id]?mapBox('tm'+t.id,false,'Karte Weiterfahrt '+(t.name||'')):'')+'</div></div></div>';}).join(''):'';
 var UL0=uList();$('ounter').innerHTML=UL0.length?'<h3 class="rbh">Übernachtungen</h3>'+UL0.map(function(u){var st2=uStats(u),rooms=uRoomsSorted(u);
  return '<div class="rbu"><div class="rbuh"><span class="stdot udot">'+uIco(u.art||'Hotel')+'</span><span class="stt"><span class="stk">'+esc(u.art||'Unterkunft')+'</span><b class="stn">'+esc(u.name||'Unterkunft ohne Namen')+'</b><span class="stm">'+esc(uZeitraum(u)||'Zeitraum offen')+'</span></span>'+(u.tel?'<a class="kcall" href="'+esc(telHref(u.tel,u.reg||regionOf()))+'" aria-label="Unterkunft anrufen">'+PHI+'</a>':'')+'</div>'
   +(u.addr?'<div class="tladdr">'+esc(u.addr)+'</div>':'')+(u.hinweis?'<p class="tlnote">'+esc(u.hinweis)+'</p>':'')
   +(rooms.length?'<div class="rbrooms">'+rooms.map(function(z){return '<div><span class="rbzn">'+esc(z.nr||(z.typ==='EZ'?'EZ':'DZ'))+'</span><b>'+esc([z.p1,z.typ==='EZ'?'':z.p2].filter(Boolean).join(', ')||'–')+'</b>'+(z.typ==='EZ'?'<span class="small"> Einzelzimmer</span>':'')+(z.bem&&z.bem!=='Aufpreis'?'<span class="small"> · '+esc(z.bem)+'</span>':'')+'</div>';}).join('')+'</div><p class="small">'+st2.dz+' Doppelzimmer, '+st2.ez+' Einzelzimmer, '+plural(st2.pers.length,'Person','Personen')+'</p>':'')
   +(u.lat!=null?'<details class="tlmap"><summary>'+OSMI+'Karte und Koordinaten</summary>'+mapBox('u'+u.id,false,'Karte '+(u.name||'Unterkunft'))+'<div class="small">'+u.lat.toFixed(5)+', '+u.lon.toFixed(5)+' · <a href="'+osmLink(u.lat,u.lon,17)+'" target="_blank" rel="noopener">In OpenStreetMap öffnen</a></div></details>':'')+'</div>';}).join(''):'';
 $('title').textContent='Roadbook'+(tourLabel()?' · '+tourLabel():'');
 rbNav();ensureMapsSoon();
}
function rbNav(){var n=$('rbnav');if(!n)return;try{document.documentElement.style.setProperty('--hh',($('apphead').offsetHeight||56)+'px');}catch(e){}var L=[['rb-kontakt','Kontakte','okontakt'],['rb-hin',rueckOn()?'Hinfahrt':'Zeitplan','tline'],['rb-unter','Übernachtungen','ounter'],['rb-rueck','Rückfahrt','orueck'],['rb-tempo','Maut und Tempo','otempo'],['rb-fz','Fahrzeuge','oteams']].filter(function(x){var e=$(x[2]);return e&&e.innerHTML.trim();});
 var cur=n.querySelector('[aria-current]'),ck=cur&&cur.dataset.go;
 n.innerHTML=L.map(function(x){return '<button type="button" data-go="'+x[0]+'"'+(x[0]===ck?' aria-current="true"':'')+'>'+esc(x[1])+'</button>';}).join('');}
$('rbnav').addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b)return;var el=$(b.dataset.go);if(!el)return;var hh=($('apphead').offsetHeight||56)+($('rbnav').offsetHeight||40)+8;SCR.scrollTo({top:el.getBoundingClientRect().top+SCR.scrollTop-hh,behavior:'smooth'});});
SCR.addEventListener('scroll',function(){if(APP.pid!=='vorschau')return;var n=$('rbnav'),bs=n.querySelectorAll('[data-go]'),hh=($('apphead').offsetHeight||56)+n.offsetHeight+20,act=null;
 bs.forEach(function(b){var el=$(b.dataset.go);if(el&&el.getBoundingClientRect().top-hh<=0)act=b;});if(!act)act=bs[0];if(SCR.clientHeight+SCR.scrollTop>=SCR.scrollHeight-4&&bs.length)act=bs[bs.length-1];bs.forEach(function(b){if(b===act)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 if(act&&act.scrollIntoView&&n.scrollWidth>n.clientWidth){var r=act.getBoundingClientRect(),nr=n.getBoundingClientRect();if(r.left<nr.left||r.right>nr.right)n.scrollLeft+=r.left-nr.left-20;}},{passive:true});

/* ---------- Deckblatt-Grafik ---------- */
function crng(seed){var a=7;for(var i=0;i<seed.length;i++)a=(Math.imul(a,31)+seed.charCodeAt(i))|0;return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function cmix(c1,c2,t){var a=parseInt(c1.slice(1),16),b=parseInt(c2.slice(1),16),f=function(sh){return Math.round((a>>sh&255)*(1-t)+(b>>sh&255)*t);};return 'rgb('+f(16)+','+f(8)+','+f(0)+')';}
var coverImgCache={src:'',img:null};
function coverImg(){if(!S.cover)return Promise.resolve(null);if(coverImgCache.src===S.cover&&coverImgCache.img)return Promise.resolve(coverImgCache.img);
 return new Promise(function(res){var im=new Image();im.onload=function(){coverImgCache={src:S.cover,img:im};res(im);};im.onerror=function(){res(null);};im.src=S.cover;});}
async function drawCover(cv,withText){
 var c=cv.getContext('2d'),W=cv.width,H=cv.height,reg=regionOf(),R=REGIONS[reg]||REG_NEUTRAL,rnd=crng(reg||'neutral'),hz=H*0.6,u=W/1240,img=await coverImg();
 c.save();
 if(img){var sc=Math.max(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*sc,ih=img.naturalHeight*sc;c.drawImage(img,(W-iw)/2,(H-ih)/2,iw,ih);}
 else{
  var g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,R.sky[0]);g.addColorStop(0.55,R.sky[1]);g.addColorStop(1,R.sky[2]);c.fillStyle=g;c.fillRect(0,0,W,H);
  var gl=c.createRadialGradient(W*0.7,hz-H*0.05,0,W*0.7,hz-H*0.05,W*0.55);gl.addColorStop(0,'rgba(255,244,220,0.55)');gl.addColorStop(1,'rgba(255,244,220,0)');c.fillStyle=gl;c.fillRect(0,0,W,hz+H*0.1);
  for(var i=0;i<170;i++){var sy=rnd()*hz*0.9,sx=rnd()*W;c.fillStyle='rgba(255,255,255,'+(0.25+rnd()*0.55)*(1-sy/hz*0.6)+')';c.beginPath();c.arc(sx,sy,(0.8+rnd()*2.2)*u,0,7);c.fill();}
  var AMP={alpen:[0.25,0.18,0.11,0.05],berge:[0.17,0.12,0.075,0.04],huegel:[0.07,0.06,0.045,0.035],flach:[0.025,0.018,0.012,0.01]}[R.terr],K={alpen:[7,13,29],berge:[5,9,21],huegel:[2.2,4,7],flach:[1.5,3,5]}[R.terr];
  var ridges=[];
  for(var L=0;L<4;L++){var base=hz+H*(0.012+L*0.055),amp=H*AMP[L],p1=rnd()*6,p2=rnd()*6,p3=rnd()*6,jag=R.terr==='alpen'||R.terr==='berge',walk=0,pts=[];
   for(var x=0;x<=W+8;x+=6*u){var t=x/W*Math.PI,v=0.55+0.45*(0.6*Math.sin(t*K[0]*(1+L*0.15)+p1)+0.3*Math.sin(t*K[1]+p2)+0.1*Math.sin(t*K[2]+p3));if(jag){walk+=(rnd()-0.5)*0.05;walk*=0.9;v=Math.pow(Math.max(0,v+walk),1.4);}pts.push([x,base-amp*v]);}
   ridges.push({pts:pts,base:base,amp:amp});
   c.beginPath();c.moveTo(0,H);pts.forEach(function(q){c.lineTo(q[0],q[1]);});c.lineTo(W,H);c.closePath();
   var lg2=c.createLinearGradient(0,base-amp,0,H);lg2.addColorStop(0,R.land[L]);lg2.addColorStop(1,cmix(R.land[L],'#000000',0.35));c.fillStyle=lg2;c.fill();
   if(jag&&L<2){c.save();c.clip();c.fillStyle='rgba(250,252,255,'+(L?0.75:0.9)+')';var lim=base-amp*(L?0.62:0.55);c.beginPath();c.moveTo(0,0);pts.forEach(function(q){c.lineTo(q[0],Math.min(lim+Math.sin(q[0]*0.05)*6*u,H));});c.lineTo(W,0);c.closePath();c.fill();c.restore();}
   if(R.extra==='meer'&&L===1){var sy0=base+H*0.02;var sg=c.createLinearGradient(0,sy0,0,sy0+H*0.08);sg.addColorStop(0,'#5d7fa6');sg.addColorStop(1,'#2c4466');c.fillStyle=sg;c.beginPath();c.moveTo(0,sy0);c.lineTo(W*0.55,sy0);c.quadraticCurveTo(W*0.4,sy0+H*0.05,W*0.25,sy0+H*0.09);c.lineTo(0,sy0+H*0.09);c.closePath();c.fill();c.strokeStyle='rgba(255,236,200,0.5)';c.lineWidth=2*u;for(var m=0;m<14;m++){var my=sy0+H*0.006+m*H*0.005,mx=W*(0.3+rnd()*0.2);c.beginPath();c.moveTo(mx,my);c.lineTo(mx+W*(0.03+rnd()*0.06),my);c.stroke();}}
   if(R.extra==='wald'&&(L===1||L===2)){c.fillStyle=cmix(R.land[L],'#000000',0.3);for(var tx2=0;tx2<W;tx2+=(L===1?9:14)*u){if(rnd()<0.35)continue;var idx=Math.min(pts.length-1,Math.round(tx2/(6*u))),ty=pts[idx][1]+4*u,th=(L===1?28:46)*u*(0.7+rnd()*0.6);c.beginPath();c.moveTo(tx2,ty-th);c.lineTo(tx2+th*0.28,ty);c.lineTo(tx2-th*0.28,ty);c.closePath();c.fill();}}
  }
  var fb=ridges[3].base-ridges[3].amp;
  if(R.extra==='weizen'){c.strokeStyle='rgba(120,85,20,0.35)';c.lineWidth=1.6*u;for(var w=0;w<1400;w++){var wy=fb+rnd()*(H-fb),wx=rnd()*W,wl=(4+(wy-fb)/(H-fb)*22)*u;c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+wl*0.15,wy-wl);c.stroke();}}
  if(R.extra==='reben'||R.extra==='rosen'){var vx=W*0.5,vy=fb-H*0.01;c.strokeStyle=R.extra==='reben'?'rgba(20,40,10,0.55)':'rgba(40,60,30,0.35)';c.lineWidth=3*u;for(var r2=-12;r2<=12;r2++){var bx=W*0.5+r2*W*0.09;c.beginPath();c.moveTo(vx+r2*W*0.012,vy+H*0.015);c.lineTo(bx,H);c.stroke();
    if(R.extra==='rosen'){for(var d=0;d<16;d++){var tt=(d+rnd())/16,px=vx+r2*W*0.012+(bx-vx-r2*W*0.012)*tt,py=vy+H*0.015+(H-vy-H*0.015)*tt;c.fillStyle=rnd()<0.5?'rgba(226,88,140,0.85)':'rgba(245,150,185,0.85)';c.beginPath();c.arc(px,py,(1.5+tt*7)*u,0,7);c.fill();}}}}
  if(R.extra==='fluss'){var fy=ridges[2].base-ridges[2].amp*0.3;c.fillStyle='rgba(150,185,215,0.85)';c.beginPath();c.moveTo(W*0.12,fy);c.bezierCurveTo(W*0.35,fy+H*0.03,W*0.0,fy+H*0.12,-W*0.05,H*0.98);c.lineTo(-W*0.05,H);c.lineTo(W*0.28,H);c.bezierCurveTo(W*0.2,fy+H*0.15,W*0.42,fy+H*0.04,W*0.16,fy);c.closePath();c.fill();}
 }
 /* Straße mit Konvoi (immer, auch auf eigenem Foto nicht) */
 if(!img){var top=hz+H*0.07,cx=W*0.56;c.fillStyle='rgba(36,40,46,0.95)';c.beginPath();c.moveTo(cx-4*u,top);c.lineTo(cx+4*u,top);c.quadraticCurveTo(W*0.66,H*0.82,W*0.98,H);c.lineTo(W*0.18,H);c.quadraticCurveTo(W*0.52,H*0.82,cx-4*u,top);c.closePath();c.fill();
  function roadX(t){var x0=cx,x1=W*0.58;return (1-t)*(1-t)*x0+2*(1-t)*t*(W*0.59)+t*t*x1;}
  c.fillStyle='rgba(255,255,255,0.75)';for(var dsh=0;dsh<26;dsh++){var t1=Math.pow(dsh/26,1.8),t2=Math.pow((dsh+0.45)/26,1.8),y1=top+(H-top)*t1,y2=top+(H-top)*t2;var wdt=(1+t1*8)*u;c.beginPath();c.moveTo(roadX(t1)-wdt,y1);c.lineTo(roadX(t1)+wdt,y1);c.lineTo(roadX(t2)+wdt*1.2,y2);c.lineTo(roadX(t2)-wdt*1.2,y2);c.closePath();c.fill();}
  [0.08,0.16,0.27,0.42].forEach(function(t,ix){var yy=top+(H-top)*t,sz=(14+t*170)*u,x=roadX(t)+sz*0.45+t*W*0.02;var bw=sz,bh=sz*0.95;
   c.fillStyle='rgba(0,0,0,0.35)';c.fillRect(x-bw/2,yy-bh*0.05,bw*1.05,bh*0.1);
   c.fillStyle='#1c1c1c';c.fillRect(x-bw*0.42,yy-bh*0.08,bw*0.18,bh*0.12);c.fillRect(x+bw*0.24,yy-bh*0.08,bw*0.18,bh*0.12);
   var tg=c.createLinearGradient(0,yy-bh,0,yy);tg.addColorStop(0,'#f4f4f2');tg.addColorStop(1,'#c9ccce');c.fillStyle=tg;c.fillRect(x-bw/2,yy-bh,bw,bh*0.9);
   var fl2=R.flag;for(var k=0;k<fl2.length;k++){c.fillStyle=fl2[k];c.fillRect(x-bw/2,yy-bh*0.5+k*bh*0.12/fl2.length,bw,bh*0.12/fl2.length+0.5);}
   c.strokeStyle='rgba(0,0,0,0.25)';c.lineWidth=Math.max(0.6,sz*0.02);c.beginPath();c.moveTo(x,yy-bh);c.lineTo(x,yy-bh*0.1);c.stroke();
   c.fillStyle='#ff3b2f';c.shadowColor='rgba(255,60,40,0.9)';c.shadowBlur=sz*0.25;c.fillRect(x-bw*0.47,yy-bh*0.22,bw*0.1,bh*0.07);c.fillRect(x+bw*0.37,yy-bh*0.22,bw*0.1,bh*0.07);c.shadowBlur=0;});
 }
 /* Abdunklung oben/unten für Lesbarkeit, Flaggenleiste */
 var ov=c.createLinearGradient(0,0,0,H*0.42);ov.addColorStop(0,'rgba(8,12,22,0.72)');ov.addColorStop(1,'rgba(8,12,22,0)');c.fillStyle=ov;c.fillRect(0,0,W,H*0.42);
 var ob=c.createLinearGradient(0,H*0.8,0,H);ob.addColorStop(0,'rgba(0,0,0,0)');ob.addColorStop(1,'rgba(0,0,0,0.6)');c.fillStyle=ob;c.fillRect(0,H*0.8,W,H*0.2);
 var fl=R.flag,fh=H*0.012;fl.forEach(function(col,i){c.fillStyle=col;c.fillRect(i*W/fl.length,H-fh,W/fl.length+1,fh);});
 if(withText){var yr=String(S.date||'').slice(0,4),f='Helvetica, Arial, sans-serif',m=W*0.075;c.fillStyle='#fff';c.textBaseline='alphabetic';
  c.globalAlpha=0.9;c.font='bold '+Math.round(W*0.022)+'px '+f;c.fillText('WEIHNACHTSPÄCKCHENKONVOI'+(yr?' '+yr:''),m,H*0.14);c.globalAlpha=1;
  c.font='bold '+Math.round(W*0.133)+'px '+f;c.fillText('ROADBOOK',m-W*0.006,H*0.225);
  R.flag.forEach(function(col,i){c.fillStyle=col;c.fillRect(m+i*W*0.3/R.flag.length,H*0.243,W*0.3/R.flag.length,H*0.006);});
  var sub=regionSub(),cy=String(S.date||'').slice(0,4)||String(new Date().getFullYear());c.fillStyle='#fff';c.font='bold '+Math.round(W*0.068)+'px '+f;if(sub)c.fillText(sub,m,H*0.297);c.fillText(cy,m,sub?H*0.297+W*0.088:H*0.297);}
 c.restore();
}
var covT=null;
function drawCoverPrev(){clearTimeout(covT);covT=setTimeout(function(){var cv=$('covprev');if(!cv)return;drawCover(cv,true);var d=$('covDel');if(d)d.hidden=!S.cover;var up=$('covUp');if(up)up.textContent=S.cover?'Anderes Titelbild wählen':'Eigenes Titelbild wählen';},60);}
$('covUp').addEventListener('click',function(){$('covFile').click();});
$('covDel').addEventListener('click',function(){S.cover='';touch('titelbild');drawCoverPrev();$('covMsg').textContent='Eigenes Bild entfernt, die Grafik der Region wird verwendet.';});
$('covFile').addEventListener('change',async function(){var f=this.files&&this.files[0];this.value='';if(!f)return;
 try{var L=await bImg(f),cv=cvDraw(L.im,1600);URL.revokeObjectURL(L.u);var q=0.82,d=cv.toDataURL('image/jpeg',q);while(d.length>420000&&q>0.45){q-=0.1;d=cv.toDataURL('image/jpeg',q);}
  S.cover=d;touch('titelbild');drawCoverPrev();$('covMsg').innerHTML='<span class="ok">Titelbild übernommen.</span>';}
 catch(e){$('covMsg').innerHTML='<span class="err">Bild konnte nicht übernommen werden: '+esc(e.message||e)+'</span>';}});

/* ---------- Einstellungen ---------- */
var FIELDS=['region','date','time','speed','dwell','fahrer','pkw','lkw','bus'];
FIELDS.forEach(function(k){var el=$(k);el.addEventListener('input',function(){S[k]=el.type==='number'&&el.value!==''?num(el.value):el.value;touch('konvoi');if(k==='pkw'||k==='lkw'||k==='bus'){drawFz();touch('fahrzeuge');}if(k==='region'||k==='date')drawCoverPrev();if(k==='region'){S.tour='';drawTourSel();kSync();drawUnterkunft();drawBeitr();drawK();$('kmsg').textContent=regionOf()?'Ansprechpartner der Tour '+regionOf()+', Konvoileitung und Notruf eingetragen.':'Konvoileitung und Notruf eingetragen. Mit gewählter Region kommen die Ansprechpartner der Tour dazu.';}renderRoadbookSoon();});});
var TF=[['tw','weight'],['th','height'],['tb','width'],['tl','length']];
TF.forEach(function(m){var el=$(m[0]);el.addEventListener('input',function(){S.truck[m[1]]=el.value===''?'':num(el.value);touch('konvoi');});});
function fillFields(force){var a=force?null:document.activeElement;FIELDS.forEach(function(k){if($(k)!==a)$(k).value=S[k]==null?'':S[k];});TF.forEach(function(m){if($(m[0])!==a)$(m[0]).value=S.truck[m[1]]==null?'':S.truck[m[1]];});$('tiles').value=TS[P.tiles]?P.tiles:'osm';}
$('tiles').addEventListener('change',function(){P.tiles=this.value;savePrefs();mapsFailed=false;ensureMaps();});
$('btnMaps').addEventListener('click',refreshRoadMaps);

/* ---------- PDF ---------- */
var dlP=null;try{if(window.claude&&typeof window.claude.use==='function')dlP=window.claude.use('downloads').catch(function(){return null;});}catch(e){}
var WAX='€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ',SUB={'ł':'l','Ł':'L','đ':'d','Đ':'D','ı':'i','→':'->','↓':'v','−':'-','ă':'a','Ă':'A','ș':'s','Ș':'S','ț':'t','Ț':'T','ş':'s','ţ':'t'};
var CYR='А:A,Б:B,В:V,Г:G,Д:D,Е:E,Ж:Zh,З:Z,И:I,Й:Y,К:K,Л:L,М:M,Н:N,О:O,П:P,Р:R,С:S,Т:T,У:U,Ф:F,Х:H,Ц:Ts,Ч:Ch,Ш:Sh,Щ:Sht,Ъ:A,Ь:Y,Ю:Yu,Я:Ya'.split(',').reduce(function(o,p){var q=p.split(':');o[q[0]]=q[1];o[q[0].toLowerCase()]=q[1].toLowerCase();return o;},{});
function wa(s){s=String(s==null?'':s);var o='';for(var ch of s){var c=ch.charCodeAt(0);
 if((c>=32&&c<=126)||(c>=160&&c<=255)||WAX.indexOf(ch)>=0){o+=ch;continue;}
 if(ch==='\n'||ch==='\t'||ch==='\r'){o+=' ';continue;}
 if(SUB[ch]){o+=SUB[ch];continue;}if(CYR[ch]!=null){o+=CYR[ch];continue;}
 var b=ch.normalize('NFD').replace(/[̀-ͯ]/g,'');o+=(b.length===1&&(b.charCodeAt(0)<127||(b.charCodeAt(0)>=160&&b.charCodeAt(0)<=255)))?b:'';}
 return o;}
function hexRgb(P0,h){h=String(h||'#555555').replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c;}).join('');var n=parseInt(h,16);if(isNaN(n))n=0x555555;return P0.rgb((n>>16&255)/255,(n>>8&255)/255,(n&255)/255);}
async function buildPdf(opt){
 opt=opt||{et:true,info:true,tank:true,notes:true,fahrer:true};
 try{await needLib('pdf');}catch(e){}var P0=window.PDFLib;if(!P0)throw new Error('Die PDF-Bibliothek konnte nicht geladen werden. Bitte Internetverbindung prüfen.');
 var R=sched(),doc=await P0.PDFDocument.create(),F=await doc.embedFont(P0.StandardFonts.Helvetica),B=await doc.embedFont(P0.StandardFonts.HelveticaBold);
 var lgEmb=null;async function logoEmb(){if(!lgEmb)lgEmb=await doc.embedPng(LOGO);return lgEmb;}
 var W=595.28,H=841.89,MG=40,CW=W-2*MG,ink=P0.rgb(0.07,0.12,0.1),mute=P0.rgb(0.36,0.43,0.4),lineC=P0.rgb(0.82,0.86,0.84),soft=P0.rgb(0.93,0.95,0.94),warn=P0.rgb(0.42,0.26,0),blue=P0.rgb(0.09,0.25,0.39),white=P0.rgb(1,1,1),page,y,usedMap=false,imgCache={};
 doc.setTitle(wa('Roadbook '+tourLabel()));doc.setCreator('Roadbook Weihnachtspäckchenkonvoi');
 function np(){page=doc.addPage([W,H]);y=H-MG;}
 function tx(s,x,yy,size,bold,col){var t=wa(s);if(t)page.drawText(t,{x:x,y:yy,size:size,font:bold?B:F,color:col||ink});}
 function wrap(s,w,size,font){s=wa(s);var out=[],ln='';s.split(' ').forEach(function(word){
  while(font.widthOfTextAtSize(word,size)>w&&word.length>1){var k=word.length;while(k>1&&font.widthOfTextAtSize(word.slice(0,k),size)>w)k--;if(ln){out.push(ln);ln='';}out.push(word.slice(0,k));word=word.slice(k);}
  var t=ln?ln+' '+word:word;if(font.widthOfTextAtSize(t,size)>w){out.push(ln);ln=word;}else ln=t;});if(ln)out.push(ln);return out.length?out:[''];}
 function need(h){if(y-h<MG+24)np();}
 function para(s,size,bold,col,gap,indent,rp){indent=indent||0;var ls=wrap(s,CW-indent-(rp||0),size,bold?B:F);ls.forEach(function(l){need(size+4);tx(l,MG+indent,y-size,size,bold,col);y-=size+4;});y-=gap||0;}
 function head(s){need(40);y-=8;tx(s,MG,y-13,13,true);y-=20;}
 function sect(t,minH){if(y<MG+24+(minH||170))np();else if(y<H-MG-4)y-=18;eyebrow(t);}
 function eyebrow(s){tx(String(s).toUpperCase(),MG,y-9,9,true,mute);y-=16;}
 function band(title,sub,col){page.drawRectangle({x:0,y:H-74,width:W,height:74,color:col});page.drawText(wa(title),{x:MG,y:H-50,size:24,font:B,color:white});if(sub){var ls=wrap(sub,CW,10,F);page.drawText(ls[0],{x:MG,y:H-66,size:10,font:F,color:white});}y=H-92;}
 function table(cols,rows,o2){
  o2=o2||{};var size=o2.size||9,lh=size+2.5;
  function hdr(){need(lh+8);page.drawRectangle({x:MG,y:y-lh-5,width:CW,height:lh+5,color:soft});var x=MG;cols.forEach(function(c){tx(c.t,x+3,y-lh+1,8,true,mute);x+=c.w;});y-=lh+6;}
  hdr();
  rows.forEach(function(r){
   if(r.leg){need(lh+2);tx(r.leg,MG+3,y-lh+2,8,false,mute);y-=lh+1;return;}
   var cells=cols.map(function(c,ci){var v=r.cells[ci];var parts=Array.isArray(v)?v:[v];var ls=[];parts.forEach(function(p,pi){if(p==null||p==='')return;var bold=(pi===0&&c.bold)||(p&&p.b);var txt=p&&p.t!=null?p.t:p;wrap(txt,c.w-8,size,bold?B:F).forEach(function(l){ls.push({t:l,b:bold,c:p&&p.c});});});return ls;});
   var nL=Math.max.apply(null,cells.map(function(c){return c.length||1;})),rh=nL*lh+6;
   if(y-rh<MG+24){np();hdr();}
   if(r.color)page.drawRectangle({x:MG,y:y-rh+2,width:3,height:rh-2,color:r.color});
   var x=MG;cells.forEach(function(ls,ci){ls.forEach(function(l,li){tx(l.t,x+3+(ci===0&&r.color?4:0),y-lh*(li+1)+1,size,l.b,l.c==='w'?warn:(l.c==='m'?mute:(l.c==='i'?blue:ink)));});x+=cols[ci].w;});
   if(r.links){var xl=MG;cols.forEach(function(c,ci){if(r.links[ci])pdfLink(P0,doc,page,xl,y-rh+2,c.w,rh,r.links[ci]);xl+=c.w;});}
   y-=rh;page.drawLine({start:{x:MG,y:y+2},end:{x:MG+CW,y:y+2},thickness:0.5,color:lineC});
  });
  y-=6;
 }
 function fresh(key){var c=M[key],j=NEED[key];return c&&c.url&&j&&c.sig===j.sig?c:null;}
 async function emb(key){var c=fresh(key);if(!c)return null;if(!imgCache[key])imgCache[key]=await doc.embedJpg(await smallJpg(c.url,/ov$/.test(key)?1000:640,0.62));usedMap=true;return imgCache[key];}
 async function img(key,maxH){var im=await emb(key);if(!im)return false;var w=CW,h=w*im.height/im.width;if(maxH&&h>maxH){h=maxH;w=h*im.width/im.height;}need(h+6);page.drawImage(im,{x:MG,y:y-h,width:w,height:h});y-=h+8;return true;}
 async function imgAt(key,x,yy,w,h,cap){if(cap)tx(cap,x,yy+4,8,true,mute);page.drawRectangle({x:x,y:yy-h,width:w,height:h,color:soft});var im=await emb(key);if(im)page.drawImage(im,{x:x,y:yy-h,width:w,height:h});else tx('Karte nicht verfügbar',x+8,yy-h/2,8,false,mute);}
function zpRows(RX){var rows=[];
 RX.rows.forEach(function(r){var s=r.s;
  if(r.i>0&&r.legKm>0)rows.push({leg:kmf(r.legKm)+', '+hm(r.legMin)+' Fahrzeit'});
  var sp=S.teams.filter(function(t){return t.ab===s.key;}).map(function(t){return{t:'Konvoiteilung: '+(t.name||'Team')+' weiter nach '+(t.ziel&&t.ziel.name||'?'),c:'i'};});
  rows.push({cells:[String(r.i+1),r.i?stamp(r.arr):'–',s.k==='ziel'||!isStop(s)?'–':stamp(r.dep),
   [{t:stName(s),b:true},{t:label(s)+(r.dwell?', '+dwTxt(r):''),c:'m'},s.o.addr?{t:s.o.addr,c:'m'}:null,s.o.lat!=null?{t:s.o.lat.toFixed(5)+', '+s.o.lon.toFixed(5),c:'m'}:null],
   kmf(r.km),[s.o.note?{t:s.o.note,c:s.o.type==='hinweis'?'i':null}:null].concat(sp,r.warn.map(function(w){return{t:w,c:'w'};}))],links:s.o.lat!=null?{3:navUrls(s.o.lat,s.o.lon)[1][1]}:null});
 });
 return rows;}
async function etPages(RX,kp,ttl){
  for(var ei=0;ei<RX.etappen.length;ei++){var e=RX.etappen[ei],a=e.from,b=e.to,so=b.s.o;
   np();band(ttl+(ei+1),stName(a.s)+'  >  '+stName(b.s),P0.rgb(0.11,0.36,0.27));
   if(ks.length){var ksl=ks.filter(function(k){return kKind(k)==='leitung'||/tourleit|teamleit/i.test(k.rolle||'');}).slice(0,3);para('Notruf 112'+(ksl.length?'   ·   '+ksl.map(function(k){return [k.name,k.tel].filter(Boolean).join(' ');}).join('   ·   '):'')+'   ·   Alle Kontakte auf Seite 2',8.5,true,mute,4);}
   var colW=(CW-12)/2,x2=MG+colW+12,top=y;
   var box=function(x,yy,lab,val,size){size=size||13;tx(String(lab).toUpperCase(),x,yy-8,7.5,true,mute);var ls=wrap(val,colW,size,B).slice(0,3);ls.forEach(function(l,li){tx(l,x,yy-10-(size+3)*(li+1)+3,size,true);});return 14+(size+3)*ls.length+8;};
   var hl=box(MG,top,'Startpunkt',stName(a.s)),hr=box(x2,top,label(b.s),stName(b.s));
   var y2=top-Math.max(hl,hr),yR=y2;
   tx('ADRESSE UND KOORDINATEN',x2,yR-8,7.5,true,mute);yR-=22;
   [so.addr||'',so.lat!=null?so.lat.toFixed(6)+', '+so.lon.toFixed(6):'',so.note||''].filter(Boolean).forEach(function(line){wrap(line,colW,9.5,F).forEach(function(l){tx(l,x2,yR,9.5,false);if(so.lat!=null)pdfLink(P0,doc,page,x2,yR-3,colW,12,navUrls(so.lat,so.lon)[1][1]);yR-=12;});});
   if(so.lat!=null){tx('NAVIGATION STARTEN',x2,yR-6,7.5,true,mute);yR-=12;yR-=pdfNav(P0,doc,page,F,B,x2,yR,colW,so.lat,so.lon)+8;}
   y2-=box(MG,y2,'Strecke',kmf(e.km));y2-=box(MG,y2,'Fahrzeit','ca. '+hm(e.min));
   y2-=box(MG,y2,'Abfahrt / Ankunft',stamp(a.dep)+'  /  '+stamp(b.arr),10.5);
   y=Math.min(y2,yR-6);
   var notes2=e.hints.map(function(h){return stName(h.s)+(h.s.o.note?': '+h.s.o.note:'');}).concat(e.splits.map(function(t){return 'Konvoiteilung: '+(t.name||'Team')+' fährt weiter nach '+(t.ziel&&t.ziel.name||'?');}));
   if(b.dwell)notes2.push(label(b.s)+': '+dwTxt(b)+(vt(b.s)==='aufenthalt'?'':' Aufenthalt')+(isPause(b.s)&&needCard()?', Lkw: Fahrerkarte des neuen Fahrers stecken':''));
   try{var fpd=fpFrom(a.s.key);if(fpd.length)notes2.unshift('Am Steuer: '+fpd.join(' · '));}catch(e){}
   notes2.forEach(function(n){para('> '+n,10,true,blue,0);});y-=6;
   var dh=colW*360/640,oh=Math.min(CW*360/640,y-MG-30-dh-40);
   await imgAt(kp+'et'+ei,MG,y-12,CW,oh,'ÜBERSICHT');y-=oh+30;
   await imgAt(a.s.key,MG,y-12,colW,dh,'DETAIL ABFAHRT');await imgAt(b.s.key,x2,y-12,colW,dh,'DETAIL ANKUNFT');y-=dh+24;
  }
 }
 function vehTable(rows){table([{t:'Rufname',w:70,bold:true},{t:'Kennzeichen',w:90,bold:true},{t:'Tourleitung',w:120},{t:'Besatzung',w:235}],rows.map(function(x){return{cells:[x.o.ruf||x.lab,x.o.kz||'–',x.o.leiter,x.o.crew]};}));}
 /* Deckblatt */
 var hasCover=false;
 try{var cvb=document.createElement('canvas');cvb.width=1050;cvb.height=1485;await drawCover(cvb,false);var cim=await doc.embedJpg(cvb.toDataURL('image/jpeg',0.72));
  page=doc.addPage([W,H]);hasCover=true;page.drawImage(cim,{x:0,y:0,width:W,height:H});
  var RG=REGIONS[regionOf()]||REG_NEUTRAL,yr=String(S.date||'').slice(0,4);
  page.drawText(wa('WEIHNACHTSPÄCKCHENKONVOI'+(yr?' '+yr:'')),{x:MG+6,y:H-118,size:11,font:B,color:white,opacity:0.9});
  page.drawText('ROADBOOK',{x:MG+2,y:H-190,size:66,font:B,color:white});
  var fl=RG.flag,fw=150/fl.length;fl.forEach(function(c,i){page.drawRectangle({x:MG+6+i*fw,y:H-212,width:fw,height:5,color:hexRgb(P0,c)});});
  var sub=regionSub(),cyr=yr||String(new Date().getFullYear()),ss=34;if(sub){while(B.widthOfTextAtSize(wa(sub),ss)>CW&&ss>16)ss-=2;page.drawText(wa(sub),{x:MG+4,y:H-256,size:ss,font:B,color:white});}
  page.drawText(cyr,{x:MG+4,y:sub?H-256-ss-10:H-256,size:ss,font:B,color:white});
  if(LOGO){try{var lg0=await logoEmb(),lh0=66,lw0=lh0*lg0.width/lg0.height;page.drawImage(lg0,{x:W-MG-lw0,y:H-MG-lh0,width:lw0,height:lh0});}catch(e){}}
  var rkD=S.rueck&&S.rueck.date,l1=[S.date?'Abfahrt '+dde(S.date)+(S.time?', '+S.time+' Uhr':''):'',rkD?'Rückfahrt '+dde(rkD)+(S.rueck.time?', '+S.rueck.time+' Uhr':''):'',rkD?'':(T().start.name||'')].filter(Boolean).join(' · '),l2=(T().start.name||T().ziel.name)?(T().start.name||'Start')+'  >  '+(T().ziel.name||'Ziel offen'):'';
  if(l2)page.drawText(wa(l2),{x:MG+6,y:78,size:13,font:B,color:white});
  if(l1)page.drawText(wa(l1),{x:MG+6,y:60,size:11,font:F,color:white,opacity:0.92});
  if(S.cover)page.drawText(wa('Titelbild: eigenes Foto'),{x:W-MG-F.widthOfTextAtSize('Titelbild: eigenes Foto',7),y:24,size:7,font:F,color:white,opacity:0.7});
 }catch(e){hasCover=false;}
 /* Titelseite */
 np();var lgRp=0,lgBottom=H;
 if(LOGO){try{var lg=await logoEmb(),lh=72,lw=lh*lg.width/lg.height;page.drawImage(lg,{x:W-MG-lw,y:H-MG-lh+6,width:lw,height:lh});lgRp=lw+14;lgBottom=H-MG-lh;}catch(e){}}
 eyebrow('Roadbook');
 para(tourLabel()||'Weihnachtspäckchenkonvoi',22,true,ink,2,0,lgRp);
 var first=R.rows[0],last=R.rows[R.rows.length-1];
 para((T().start.name||'Start')+' nach '+(T().ziel.name||'Ziel offen')+(R.branches.length?', '+R.branches.length+' Konvoiteilung'+(R.branches.length>1?'en':''):''),12,false,ink,6,0,lgRp);
 if(y>lgBottom-8)y=lgBottom-8;
 table([{t:'Abfahrt',w:130},{t:'Ankunft am Ziel',w:130},{t:'Strecke',w:85},{t:'Fahrzeit',w:85},{t:'Standzeit',w:85}],
  [{cells:[stamp(first.dep),R.total>0?stamp(last.arr):'–',kmf(R.total),hm(R.drive),hm(R.stand)]}]);
 if(rueckOn()){var RB0=withTrip(S.rueck,sched),RL0=RB0.rows[RB0.rows.length-1];para('Rückfahrt: '+stName(RB0.rows[0].s)+' nach '+stName(RL0.s),10,true,ink,2);table([{t:'Abfahrt',w:130},{t:'Ankunft',w:130},{t:'Strecke',w:85},{t:'Fahrzeit',w:85},{t:'Standzeit',w:85}],[{cells:[stamp(RB0.rows[0].dep),RB0.total>0?stamp(RL0.arr):'–',kmf(RB0.total),hm(RB0.drive),hm(RB0.stand)]}]);}
 var ks=S.kontakte.filter(function(k){return k.name||k.tel;});
 if(ks.length){head('Teamleitung und Ansprechpartner');table([{t:'Rolle',w:150},{t:'Name',w:185},{t:'Telefon',w:180,bold:true}],ks.map(function(k){var tl=telIntl(k.tel);return{cells:[k.rolle||'Ansprechpartner',k.name,k.tel],links:tl?{2:'tel:'+tl}:null};}));}
 var nt=namedTeams();
 if(nt.length){head('Teams');table([{t:'Team',w:110,bold:true},{t:'Ziel',w:120},{t:'Konvoiteilung an',w:125},{t:'Fahrzeuge',w:160}],nt.map(function(t){var ab=t.ab?stationList().find(function(s){return s.key===t.ab;}):null;return{color:hexRgb(P0,t.farbe),cells:[t.name,t.ab?(t.ziel&&t.ziel.name||'offen'):(T().ziel.name||'Ziel'),ab?stName(ab):'–',teamFz(t.id).map(function(x){return (x.o.ruf||x.lab)+(x.o.kz?' ('+x.o.kz+')':'');}).join(', ')||'–']};}));}
 var hints=[];
 if(needCard())hints.push(CARDTXT);
 if(!(opt.info&&ixHas112(opt)))hints.push(MEDTXT);
 hints.push('Tipp: Telefonnummern, Stationen im Zeitplan und die Navigationsknöpfe auf den Etappenseiten sind antippbar (Waze, Google Maps, Apple Karten).');
 if(T().route&&T().route.profile==='car')hints.push('Route als Pkw-Route berechnet, Lkw-Beschränkungen nicht berücksichtigt.');
 if(hints.length){head('Hinweise');hints.forEach(function(h){para(h,9.5,false,(h===CARDTXT||h===MEDTXT||/^Tipp/.test(h))?blue:warn,2);});}
 if(fresh('ov')){need(362);head('Übersicht');await img('ov',330);}
 /* Teams und Fahrzeuge */
 var fr=fzRows();
 var groups=teamGroups();
 if(groups.length){sect('Fahrzeuge',120);
  for(var gi=0;gi<groups.length;gi++){var g=groups[gi],t=g.t;
   need(60);
   if(t)para(t.ab?'Konvoiteilung an '+stName(stationList().find(function(s){return s.key===t.ab;})||{o:{}})+', weiter nach '+(t.ziel&&t.ziel.name||'(Ziel offen)'):'Fährt bis '+(T().ziel.name||'Ziel'),9,false,mute,t.hinweis?0:4);
   if(t&&t.hinweis)para(t.hinweis,9,false,mute,4);
   if(g.rows.length)vehTable(g.rows);else y-=4;
  }
  if((S.ohneFz||[]).length)para('Ohne Fahrzeugzuordnung: '+S.ohneFz.join(', '),9,false,mute,4);
 }
 /* Zeitplan */
 if(opt.trip!=='rueck'){sect(rueckOn()?'Zeitplan Hinfahrt':'Zeitplan',200);
 var rows=zpRows(R);
 table([{t:'#',w:20},{t:'Ankunft',w:76},{t:'Abfahrt',w:76},{t:'Station',w:176},{t:'km',w:48},{t:'Hinweise',w:119}],rows);
 if(R.branches.length){head('Weiterfahrt der Teams');table([{t:'Team',w:110,bold:true},{t:'Ab',w:140},{t:'Nach',w:110},{t:'Strecke',w:70},{t:'Ankunft',w:85}],R.branches.map(function(b){return{color:hexRgb(P0,b.team.farbe),cells:[b.team.name||'Team',[stName(b.row.s),{t:stamp(b.row.dep),c:'m'}],b.team.ziel&&b.team.ziel.name||'–',b.km?[kmf(b.km),{t:hm(b.min),c:'m'}]:'–',b.km?stamp(b.arr):'–']};}));}}
 try{if(typeof pdfMaut==='function')pdfMaut({sect:sect,table:table,para:para,warn:warn,CW:CW});}catch(e){console.warn(e);}
 /* Fahrerplan */
 if(opt.fp){var FPR=[];try{FPR=fpPdfRows().filter(function(r){return opt.trip==='both'||(opt.trip==='hin'?r.e[0]==='H':r.e[0]==='R');});}catch(e){}
  if(FPR.length){sect('Fahrerplan',160);para('H = Hinfahrt, R = Rückfahrt. Fahrerwechsel an jeder Pause.',8.5,false,mute,4);table([{t:'Etappe',w:42,bold:true},{t:'Strecke',w:190},{t:'Abfahrt',w:88},{t:'Am Steuer',w:195,bold:true}],FPR.map(function(r){return{cells:[r.e,r.w,r.t,r.d.split(', ')]};}));}}
 /* Übernachtungen */
 var UL1=uList();if(UL1.length){sect('Übernachtungen',200);
  for(var ui=0;ui<UL1.length;ui++){var u=UL1[ui],rooms=uRoomsSorted(u),st=uStats(u),mapH=(CW/2-6)*360/640;
   need(60+(fresh('u'+u.id)?mapH:0));
   page.drawRectangle({x:MG,y:y-16,width:6,height:16,color:P0.rgb(0.42,0.11,0.6)});tx(u.name||'Unterkunft ohne Namen',MG+12,y-13,13,true);y-=22;
   var top0=y,colW2=CW/2-6,lines=[u.art||'Unterkunft',uZeitraum(u),u.addr,u.tel?'Telefon: '+u.tel:'',u.lat!=null?u.lat.toFixed(6)+', '+u.lon.toFixed(6):'',u.hinweis].filter(Boolean);
   lines.forEach(function(l,li){wrap(l,colW2,9.5,li===2?B:F).forEach(function(w){tx(w,MG,y-10,9.5,li===2,li===0?mute:ink);if(u.tel&&/^Telefon: /.test(l)){var tl=telIntl(u.tel,CC[u.reg||regionOf()]);if(tl)pdfLink(P0,doc,page,MG,y-13,colW2,13,'tel:'+tl);}y-=13;});});
   if(u.lat!=null){y-=4;y-=pdfNav(P0,doc,page,F,B,MG,y,colW2,u.lat,u.lon)+6;}
   if(fresh('u'+u.id)){var im=await emb('u'+u.id);page.drawImage(im,{x:MG+colW2+12,y:top0-mapH,width:colW2,height:mapH});y=Math.min(y,top0-mapH)-8;}else y-=4;
   if(rooms.length){table([{t:'Zimmer',w:60},{t:'Art',w:95},{t:'Belegung',w:230,bold:true},{t:'Bemerkung',w:130}],rooms.map(function(z){return{cells:[z.nr||'–',z.typ==='EZ'?'Einzelzimmer':'Doppelzimmer',[z.p1,z.typ==='EZ'?'':z.p2].filter(Boolean).join(', ')||'–',z.bem||'']};}));
    para(st.dz+' Doppelzimmer, '+st.ez+' Einzelzimmer, '+plural(st.pers.length,'Person','Personen')+(st.ez?'. Einzelzimmer gegen Aufpreis.':''),8.5,false,mute,8);}
   else y-=10;
  }
 }
 /* Etappen */
 if(opt.et&&opt.trip!=='rueck'){
  await etPages(R,'','Etappe ');
  for(var bi=0;bi<R.branches.length;bi++){var br=R.branches[bi],t2=br.team;
   np();band('Konvoiteilung',(t2.name||'Team')+' fährt weiter nach '+(t2.ziel&&t2.ziel.name||'?'),hexRgb(P0,t2.farbe));
   table([{t:'Ab',w:170},{t:'Nach',w:150},{t:'Strecke',w:90},{t:'Ankunft',w:105}],[{cells:[[stName(br.row.s),{t:stamp(br.row.dep),c:'m'}],t2.ziel&&t2.ziel.name||'–',br.km?[kmf(br.km),{t:hm(br.min),c:'m'}]:'–',br.km?stamp(br.arr):'–']}]);
   if(t2.hinweis)para(t2.hinweis,10,false,ink,4);
   var tf=teamFz(t2.id);if(tf.length){head('Fahrzeuge');vehTable(tf);}
   if(fresh('tm'+t2.id)){head('Strecke');await img('tm'+t2.id,330);}
  }
 }
 /* Rückfahrt */
 if(rueckOn()&&opt.trip!=='hin'){var RB=withTrip(S.rueck,sched),RL=RB.rows[RB.rows.length-1];
  np();band('Rückfahrt',stName(RB.rows[0].s)+'  >  '+stName(RL.s),P0.rgb(0.12,0.29,0.5));
  table([{t:'Abfahrt',w:130},{t:'Ankunft am Ziel',w:130},{t:'Strecke',w:85},{t:'Fahrzeit',w:85},{t:'Standzeit',w:85}],[{cells:[stamp(RB.rows[0].dep),RB.total>0?stamp(RL.arr):'–',kmf(RB.total),hm(RB.drive),hm(RB.stand)]}]);
  if(!S.rueck.date)para('Noch kein Abfahrtsdatum der Rückfahrt eingetragen. Die Zeiten gelten vorläufig.',9.5,false,warn,4);
  if(S.rueck.route&&S.rueck.route.profile==='car')para('Rückfahrt als Pkw-Route berechnet, Lkw-Beschränkungen nicht berücksichtigt.',9.5,false,warn,4);
  if(fresh('rov')){need(332);head('Übersicht');await img('rov',300);}
  head('Zeitplan Rückfahrt');table([{t:'#',w:20},{t:'Ankunft',w:76},{t:'Abfahrt',w:76},{t:'Station',w:176},{t:'km',w:48},{t:'Hinweise',w:119}],zpRows(RB));
  if(opt.et)await etPages(RB,'r','Rückfahrt · Etappe ');
 }
 /* Infoseiten, Länderinfos, Sprachhilfe (Gestaltung in fix/infox.js) */
 var PX={doc:doc,P0:P0,F:F,B:B,W:W,H:H,MG:MG,CW:CW,ink:ink,mute:mute,lineC:lineC,soft:soft,warn:warn,blue:blue,white:white,np:function(){np();},tx:tx,wrap:wrap,need:need,para:para,head:head,sect:sect,eyebrow:eyebrow,band:band,table:table,get page(){return page;},get y(){return y;},set y(v){y=v;}};
 if(opt.info){var inf=S.infos.filter(function(x){return (x.titel||x.text)&&!(opt.noInfo||{})[x.id];});if(inf.length)await pdfInfos(PX,inf);}
 if(opt.li){try{await pdfLaender(PX);}catch(e){console.warn(e);}}
 if(opt.sp){try{pdfSprache(PX);}catch(e){console.warn(e);}}
 /* Tankprotokoll: ursprüngliche Tabelle, Zellen als Formularfelder, vorbefüllt aus der Eingabemaske */
 var tveh=fr.filter(function(x){return tankHas(tankOf(tkKeyOf(x)));});
 if(opt.tank&&tveh.length){
  var form=doc.getForm(),noFill={borderWidth:0,font:F};
  var WAS=['D','B','A','M','S'],WAEH=['EUR','RON','MDL','UAH','PLN','ALL','HUF','RSD','CZK','MKD','BAM'],PAY=['Tankpool','DKV','bar','Org','Privat'];
  var cols=[['Datum',44,'t','datum'],['Tankgesellschaft',62,'t','firma'],['Land',24,'t','land'],['Ort',62,'t','ort'],['km-Stand',46,'t','km'],['Was',22,'d','was',WAS],['Menge',36,'t','menge'],['Währ.',28,'d','waeh',WAEH],['Betrag',44,'t','betrag'],['Tankpool',29,'r'],['DKV',29,'r'],['bar',29,'r'],['Org.',29,'r'],['Privat',31,'r']];
  var tot=cols.reduce(function(a,c){return a+c[1];},0),sc=CW/tot;cols.forEach(function(c){c[1]=c[1]*sc;});
  var tfield=function(name,x,yy,w,h,size,val){var f=form.createTextField(name);if(val!=null&&val!=='')f.setText(wa(val));f.addToPage(page,Object.assign({x:x,y:yy,width:w,height:h},noFill));f.setFontSize(size||7);return f;};
  var fmtD=function(d){var m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+'.'+m[2]+'.'+m[1].slice(2):(d||'');};
  var fmtN=function(v,dec){if(v===''||v==null)return '';var n=num(v);return dec?n.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2}):String(v).replace('.',',');};
  var rh=17,hh=26,MAXR=34,firstT=true;
  for(var vi=0;vi<tveh.length;vi++){
   var v=tveh[vi],tk=tankOf(tkKeyOf(v)),allRows=tk.rows||[],chunks=[];
   for(var ci0=0;ci0<Math.max(1,Math.ceil(allRows.length/MAXR));ci0++)chunks.push(allRows.slice(ci0*MAXR,(ci0+1)*MAXR));
   for(var ch=0;ch<chunks.length;ch++){
    var rows=chunks[ch],rowsN=Math.max(13,rows.length),pre='tank_'+vehKey(v)+'_'+(ch+1)+'_',tableH=32+hh+rowsN*rh+36;
    if(firstT||y-tableH<MG+24){np();eyebrow('Tankprotokoll');firstT=false;}
    tx('Tour: '+(tourLabel()||'–'),MG,y-10,9,true);tx('Fahrzeug: '+(v.o.ruf||v.lab||'–')+(ch?' (Fortsetzung)':''),MG+170,y-10,9,true);tx('Kennzeichen: '+(v.o.kz||'–'),MG+300,y-10,9,true);
    y-=16;
    tx('km Übernahme:',MG,y-10,9,false);var kx1=MG+F.widthOfTextAtSize('km Übernahme:',9)+4;page.drawLine({start:{x:kx1,y:y-12},end:{x:kx1+70,y:y-12},thickness:0.5,color:mute});tfield(pre+'km_uebernahme',kx1,y-12,70,12,9,ch?'':tk.kmA);
    tx('km Abgabe:',MG+170,y-10,9,false);var kx2=MG+170+F.widthOfTextAtSize('km Abgabe:',9)+4;page.drawLine({start:{x:kx2,y:y-12},end:{x:kx2+70,y:y-12},thickness:0.5,color:mute});tfield(pre+'km_abgabe',kx2,y-12,70,12,9,ch?'':tk.kmE);
    tx('Bezahlt mit',MG+CW-cols.slice(-5).reduce(function(a,c){return a+c[1];},0),y-10,8,true,mute);y-=16;
    var x=MG;page.drawRectangle({x:MG,y:y-hh,width:CW,height:hh,color:soft});
    cols.forEach(function(c){wrap(c[0],c[1]-3,7,B).forEach(function(l,li){tx(l,x+2,y-9-li*8,7,true,mute);});x+=c[1];});
    var gy=y-hh-rowsN*rh;
    for(var ri=0;ri<=rowsN+1;ri++){var yy=ri===0?y:y-hh-(ri-1)*rh;page.drawLine({start:{x:MG,y:yy},end:{x:MG+CW,y:yy},thickness:ri<=1?0.8:0.4,color:ri<=1?mute:lineC});}
    x=MG;for(var cj=0;cj<=cols.length;cj++){page.drawLine({start:{x:x,y:y},end:{x:x,y:gy},thickness:0.4,color:lineC});if(cj<cols.length)x+=cols[cj][1];}
    for(var rr=1;rr<=rowsN;rr++){
     var bottom=y-hh-rr*rh,rg=null,rd=rows[rr-1]||{};x=MG;
     for(var cc=0;cc<cols.length;cc++){var c=cols[cc],nm=pre+'z'+rr+'_'+c[0].replace(/[^A-Za-z]/g,''),val=c[3]?rd[c[3]]:null;
      if(c[3]==='datum')val=fmtD(val);else if(c[3]==='betrag')val=fmtN(val,true);else if(c[3]==='menge'||c[3]==='km')val=fmtN(val,false);
      if(c[2]==='t')tfield(nm,x+1,bottom+1,c[1]-2,rh-2,7,val);
      else if(c[2]==='d'){var dd=form.createDropdown(nm);dd.addOptions(c[4]);if(val&&c[4].indexOf(val)>=0)dd.select(val);dd.addToPage(page,Object.assign({x:x+1,y:bottom+1,width:c[1]-2,height:rh-2},noFill));dd.setFontSize(7);}
      else{if(!rg)rg=form.createRadioGroup(pre+'z'+rr+'_bezahlt');var bw=8;rg.addOptionToPage(PAY[cc-9],page,{x:x+(c[1]-bw)/2,y:bottom+(rh-bw)/2,width:bw,height:bw,borderWidth:0.5,borderColor:lineC});if(cc===cols.length-1&&rd.bez&&PAY.indexOf(rd.bez)>=0)rg.select(rd.bez);}
      x+=c[1];}
    }
    y=gy-10;tx('Land: D, A, CZ, SK, PL, HU, SLO, HR, RS, RO, MD, UA, BG, AL …   Was: D Diesel, B Benzin, A AdBlue, M Maut, S Sonstiges   Währung: EUR, RON, MDL, UAH, PLN, ALL, HUF, RSD, CZK',MG,y,7,false,mute);y-=26;
   }
  }
  form.updateFieldAppearances(F);
 }
 /* Notizen */
 if(opt.notes){np();eyebrow('Notizen');for(var ln=y-20;ln>MG+30;ln-=24)page.drawLine({start:{x:MG,y:ln},end:{x:MG+CW,y:ln},thickness:0.5,color:lineC});}
 var pages=doc.getPages(),pn=pages.length;
 pages[pn-1].drawText(wa('Roadbook-Tool: Björn Schirmer · Rückfragen und Verbesserungswünsche: bjoern.schirmer@wpk-ggmbh.de · 0173-7600974'),{x:MG,y:34,size:7.5,font:F,color:mute});
 pages.forEach(function(pg,i){if(i===0&&hasCover)return;var s1='Seite '+(i+1)+' von '+pn;pg.drawText(wa(s1),{x:W-MG-F.widthOfTextAtSize(s1,8),y:22,size:8,font:F,color:mute});
  if(i===0&&hasCover)return;pg.drawText(wa('Roadbook'+(tourLabel()?' · '+tourLabel():'')+(usedMap?'  ·  Karten '+tsrc().a:'')),{x:MG,y:22,size:8,font:F,color:mute});});
 return await doc.save();
}
/* Übersicht für Fahrzeugführende (aus der WPK-Vorlage, als schlanke Vektorseite nachgebaut) */
async function smallJpg(url,maxW,q){try{var im=await new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i);};i.onerror=rej;i.src=url;});
 var s=Math.min(1,maxW/im.naturalWidth),cv=document.createElement('canvas');cv.width=Math.round(im.naturalWidth*s);cv.height=Math.round(im.naturalHeight*s);var g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);
 var out=cv.toDataURL('image/jpeg',q);return out.length<url.length?out:url;}catch(e){return url;}}
function pmsgOut(html,cls){var m=$('pdfmsg');m.className='small '+(cls||'');m.innerHTML=html;}
$('btnPdf').addEventListener('click',async function(){
 var b=$('btnPdf');b.disabled=true;pmsgOut('PDF wird erstellt, Karten werden vorbereitet …');
 try{
  if(!mapsFailed){var to=new Promise(function(r){setTimeout(r,45000);});await Promise.race([ensureMaps()||Promise.resolve(),to]);if(mapQ)await Promise.race([mapQ,to]);}
  var bytes=await buildPdf(pdfOpt()),blob=new Blob([bytes],{type:'application/pdf'});
  var fn='Roadbook-'+((regionOf()||S.name||'Konvoi').replace(/[^\wäöüÄÖÜß-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')||'Konvoi')+(S.date?'-'+S.date:'')+'.pdf';
  var dl=dlP?await dlP:null;
  if(dl){try{await dl.save({filename:fn,data:blob});pmsgOut('<span class="ok">PDF gespeichert.</span>');}
   catch(e){var c=e&&e.code;pmsgOut(c==='declined'?'Speichern abgebrochen.':c==='rate_limited'?'Ein Speichern-Dialog ist schon offen.':'Download ist in dieser Ansicht nicht möglich.',c==='declined'?'':'err');}}
  else{var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
   pmsgOut('<span class="ok">PDF erstellt.</span> '+esc(fn)+' ('+Math.round(bytes.length/1024)+' KB)');}
 }catch(e){pmsgOut('PDF konnte nicht erstellt werden: '+esc(e.message||e),'err');}
 b.disabled=false;
});

/* ---------- Päckchen ---------- */
function G(s){s=String(s).toLowerCase();return /m[äa]dchen|girl/.test(s)?'m':/unisex|neutral|divers/.test(s)?'u':/jung|boy/.test(s)?'j':null;}
function A(s){s=String(s).toLowerCase();return /kindergarten|kita|vorschul|5\s*[-–]\s*7/.test(s)?'k':/grundschul|7\s*[-–]\s*10/.test(s)?'g':/teen|jugend|10\s*[-–]\s*15/.test(s)?'t':null;}
function N(c){if(typeof c==='number')return c;var n=Number(String(c).trim().replace(/\s/g,'').replace(',','.'));return isNaN(n)||String(c).trim()===''?null:n;}
function parseRows(rows){
 var res={},cols=null,total=0;
 function put(g,a,n){if(g&&a&&n){res[g+a]=(res[g+a]||0)+n;total+=n;}}
 rows.forEach(function(r){
  var m={},c=0;
  r.forEach(function(cell,i){if(typeof cell!=='number'&&G(cell)){m[i]={g:G(cell),a:A(cell)};c++;}});
  if(c>=2&&!r.some(function(x){return typeof x==='number';})){cols=m;return;}
  if(/summe|gesamt|total/i.test(String(r[0])))return;
  if(cols){var ra=null;r.forEach(function(x){if(!ra&&typeof x!=='number')ra=A(x);});
   for(var i in cols){var n=N(r[i]);if(n!==null)put(cols[i].g,cols[i].a||ra,n);}}
  else{var g=null,a=null,n2=null;r.forEach(function(x){if(typeof x!=='number'){g=g||G(x);a=a||A(x);}var v=N(x);if(typeof x==='number'||(v!==null&&!/[-–]/.test(String(x))))n2=v;});put(g,a,n2);}
 });
 return{res:res,total:total};
}
function csvRows(t){var f=t.split(/\r?\n/)[0]||'',d=(f.split(';').length>f.split(',').length)?';':(f.indexOf('\t')>-1?'\t':',');
 return t.split(/\r?\n/).filter(Boolean).map(function(l){return l.split(d).map(function(x){return x.replace(/^"|"$/g,'').trim();});});}
function done(rows,name){
 if(typeof lpFromRows==='function'&&lpFromRows(rows,name)){$('pmsg').textContent='';return;}
 var p=parseRows(rows);
 if(!p.total){$('pmsg').textContent='In „'+name+'“ konnte ich keine Zuordnung erkennen. Bestand unten von Hand eintragen.';return;}
 S.bestand=p.res;touch('bestand');drawBest();calcPk();
 $('pmsg').innerHTML='<span class="ok">'+p.total+' Päckchen aus „'+esc(name)+'“ eingelesen.</span> Bitte kurz kontrollieren.';
}
$('file').addEventListener('change',function(e){
 var f=e.target.files[0];if(!f)return;if(/\.(pdf|jpe?g|png|heic|webp)$/i.test(f.name)||/^(image\/|application\/pdf)/.test(f.type)){e.target.value='';lpRun(f);return;}var rd=new FileReader(),txt=/\.(csv|txt)$/i.test(f.name);
 rd.onload=function(){try{
  if(txt)done(csvRows(rd.result),f.name);
  else{$('pmsg').textContent='Excel-Datei wird gelesen …';needLib('xlsx').then(function(){var wb=XLSX.read(rd.result,{type:'array'}),rows=[];
   wb.SheetNames.forEach(function(n){rows=rows.concat(XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:''}));});$('pmsg').textContent='';done(rows,f.name);}).catch(function(){$('pmsg').textContent='Excel-Import nicht verfügbar (keine Verbindung). Bitte als CSV speichern.';});}
 }catch(x){$('pmsg').textContent='Datei konnte nicht gelesen werden.';}};
 if(txt)rd.readAsText(f);else rd.readAsArrayBuffer(f);
});
function grid(attr,id,vals){
 var h='<table class="pt"><tr><th></th>'+SX.map(function(x){return '<th><span class="sxd sx-'+x[0]+'"></span>'+x[1]+'</th>';}).join('')+'</tr>';
 AG.forEach(function(a){h+='<tr><th>'+a[1]+'</th>'+SX.map(function(x){var k=x[0]+a[0];
  return '<td><input type="number" min="0" id="'+attr+'-'+(id!=null?id+'-':'')+k+'" aria-label="'+x[1]+' '+a[1]+'" '+attr+'="'+k+'"'+(id!=null?' data-id="'+id+'"':'')+' value="'+(num(vals[k])||'')+'"></td>';}).join('')+'</tr>';});
 return h+'</table>';
}
function drawBest(){$('best').innerHTML='<div class="scroll">'+grid('data-b',null,S.bestand)+'</div>';}
$('best').addEventListener('input',function(e){var k=e.target.dataset.b;if(!k)return;S.bestand[k]=num(e.target.value);touch('bestand');calcPk();});
function lkwOpts(sel){return '<option value="">ohne Stellplatz</option>'+lkwList().map(function(x){return '<option value="'+lkwKey(x)+'"'+(sel===lkwKey(x)?' selected':'')+'>'+esc(lkwName(x))+'</option>';}).join('');}
function abgWarn(a){if(!a.lkw||!num(a.platz))return '';var st=palStats(a.lkw,num(a.platz)),bad=[];SX.forEach(function(x){AG.forEach(function(g){var k=x[0]+g[0];if(num(a.pk[k])&&num(st.ld[k])-num(st.u[k])<0)bad.push(x[1]+' '+g[1].split(' ')[0]);});});
 return bad.length?'<span class="wn">Mehr abgegeben, als auf Stellplatz '+num(a.platz)+' geladen ist: '+esc(bad.join(', '))+'.</span>':'';}
function abgMeta(a){var L=a.lkw?lkwList().find(function(x){return lkwKey(x)===a.lkw;}):null;return [sumObj(a.pk)>0?'':'Entwurf',dde(a.datum)||'Datum offen',L?(L.o.ruf||L.lab)+(num(a.platz)?' · Stellplatz '+num(a.platz):''):''].filter(Boolean).join(' · ');}
/* Abgabehistorie: Kopfzeilen immer, die Eingabefelder nur für geöffnete und die letzten drei Abgaben.
   Weitere Felder entstehen beim Aufklappen (abgFill). So bleibt die Seite auch bei hunderten Abgaben schnell. */
function abgBody(a){var hasL=lkwList().length;
 return '<div class="g2"><div><label for="ao-'+a.id+'">Ort</label><input list="ortliste" id="ao-'+a.id+'" data-f="ort" value="'+esc(a.ort)+'" placeholder="Wo abgegeben"></div><div><label for="ad-'+a.id+'">Datum</label><input type="date" id="ad-'+a.id+'" data-f="datum" value="'+esc(a.datum)+'"></div></div>'
  +(hasL?'<div class="g2 src"><div><label for="al-'+a.id+'">Von Lkw</label><select id="al-'+a.id+'" data-f="lkw">'+lkwOpts(a.lkw||'')+'</select></div><div><label for="ap-'+a.id+'">Stellplatz</label><input type="number" min="1" max="'+PL+'" inputmode="numeric" id="ap-'+a.id+'" data-f="platz" value="'+(num(a.platz)||'')+'"'+(a.lkw?'':' disabled')+'></div></div>':'')
  +'<h4 class="gh">Abgegebene Päckchen</h4><div class="scroll">'+grid('data-p',a.id,a.pk||{})+'</div><div class="awarn">'+abgWarn(a)+'</div>'+(a.von?'<span class="small">erfasst von '+esc(C.members[String(a.von).toLowerCase()]||a.von)+'</span>':'')
  +fotoStrip(a)+'<div class="stact"><span class="sp"></span><button type="button" class="mini danger" data-act="delabg">'+i2('trash')+'Löschen</button></div>';}
function abgFill(card){var b=card&&card.querySelector('.stbody[data-lazy]');if(!b)return;var a=S.abgaben.find(function(x){return x.id===card.dataset.id;});if(!a)return;b.innerHTML=abgBody(a);b.removeAttribute('data-lazy');try{fotoFill(card);}catch(e){}}
function drawAbg(){
 var h='',L=S.abgaben.length;
 S.abgaben.forEach(function(a,i){var n=sumObj(a.pk||{}),full=i>=L-3||(typeof CLOPEN==='object'&&CLOPEN&&CLOPEN['g'+a.id]);
  h+='<div class="abg'+clPre('g'+a.id)+'" data-id="'+a.id+'"><div class="stl clhd"><span class="stdot gdot">'+i2('gift')+'</span><span class="stt"><span class="stk">Abgabe '+(i+1)+'</span><b class="stn'+(a.ort?'':' open')+'" data-gname>'+esc(a.ort||'Ort offen')+'</b><span class="stm" data-gmeta>'+esc(abgMeta(a))+'</span></span><span class="gcnt" data-gcnt><b>'+n+'</b>Päckchen</span></div>'
  +(full?'<div class="stbody">'+abgBody(a)+'</div>':'<div class="stbody" data-lazy></div>')+'</div>';
 });
 $('abglist').innerHTML=h||emptyBox('gift','Noch keine Abgabe','Abgaben erfasst du im Ladeplan direkt am Stellplatz, auch per Sprache.','Ladeplan öffnen','ladeplan');try{fotoFill($('abglist'));}catch(e){}
 var names=[];if(T().ziel.name)names.push(T().ziel.name);S.teams.forEach(function(t){if(t.ziel&&t.ziel.name&&names.indexOf(t.ziel.name)<0)names.push(t.ziel.name);});S.abgaben.forEach(function(a){if(a.ort&&names.indexOf(a.ort)<0)names.push(a.ort);});
 $('ortliste').innerHTML=names.map(function(n){return '<option value="'+esc(n)+'">';}).join('');
}
function abgOf(t){var w=t.closest('.abg');if(!w)return null;var id=w.dataset.id;return S.abgaben.find(function(a){return a.id===id;});}
$('abglist').addEventListener('input',function(e){var t=e.target,a=abgOf(t);if(!a)return;var f=t.dataset.f;
 if(t.dataset.p)a.pk[t.dataset.p]=num(t.value);
 else if(f==='platz'){var n=Math.round(num(t.value));a.platz=n>=1&&n<=PL?n:'';}
 else if(f==='lkw'){a.lkw=t.value;if(!a.lkw)a.platz='';var pi=t.closest('.abg').querySelector('[data-f="platz"]');if(pi){pi.disabled=!a.lkw;if(!a.lkw)pi.value='';}}
 else if(f)a[f]=t.value;
 touch('abgabe:'+a.id);var c=t.closest('.abg'),w=c.querySelector('.awarn');if(w)w.innerHTML=abgWarn(a);var gn=c.querySelector('[data-gname]'),gm=c.querySelector('[data-gmeta]'),gc=c.querySelector('[data-gcnt] b');if(gn){gn.textContent=a.ort||'Ort offen';gn.classList.toggle('open',!a.ort);}if(gm)gm.textContent=abgMeta(a);if(gc)gc.textContent=sumObj(a.pk||{});calcPk();drawPalView();});
$('abglist').addEventListener('click',function(e){var db=e.target.closest('[data-act="delabg"]');if(!db)return;var a=abgOf(db);if(!a)return;S.abgaben=S.abgaben.filter(function(x){return x!==a;});touch('abgabe:'+a.id);drawAbg();calcPk();drawPalView();});
$('addabg').addEventListener('click',function(){var a={id:rid(),ort:T().ziel.name||'',datum:entryDate(),pk:{},von:C.user?meTag():''};S.abgaben.push(a);touch('abgabe:'+a.id);drawAbg();calcPk();});
/* ---------- Ladeplan ---------- */
var PL=33,PR=3,selL='',selP=0;
var SXC={j:'#2f6fd6',m:'#f08cb8',u:'#f39a2b'};
function palSexes(st){var src=st.rem>0?st.u:null,o=[];SX.forEach(function(v){var l=0,u=0;AG.forEach(function(a){l+=num(st.ld[v[0]+a[0]]);u+=num(st.u[v[0]+a[0]]);});if(l>0&&(st.rem<=0||l-u>0))o.push(v[0]);});
 if(!o.length)SX.forEach(function(v){if(AG.some(function(a){return num(st.ld[v[0]+a[0]])>0;}))o.push(v[0]);});return o;}
function lkwList(){return fzRows().filter(function(x){return x.t==='lkw';});}
function lkwKey(x){return 'lkw'+x.i;}
function lkwName(x){return (x.o.ruf||x.lab)+(x.o.tour?' · '+x.o.tour:'')+(x.o.kz?' · '+x.o.kz:'');}
function palGet(lk,p){var L=S.paletten[lk];return L&&L[p]&&L[p].pk?L[p].pk:{};}
function palUsed(lk,p){var u={};S.abgaben.forEach(function(a){if(a.lkw===lk&&num(a.platz)===p)for(var k in a.pk)u[k]=(u[k]||0)+num(a.pk[k]);});return u;}
function palStats(lk,p){var ld=palGet(lk,p),u=palUsed(lk,p),t=sumObj(ld),ab=sumObj(u);return{ld:ld,u:u,tot:t,ab:ab,rem:t-ab};}
function palAll(){var o={};lkwList().forEach(function(x){var L=S.paletten[lkwKey(x)]||{};for(var p in L){var pk=L[p].pk||{};for(var k in pk)o[k]=(o[k]||0)+num(pk[k]);}});return o;}
function loadedByCat(){return sumObj(S.bestand)?S.bestand:palAll();}
function palEditable(){return !C.konvoi||C.role==='planer';}
function drawLadeplan(){
 var host=$('truckFrame')||$('ladeplan');if(!host)return;var L=lkwList();
 if(!L.length){host.innerHTML=emptyBox('truck','Noch kein Lkw geplant','Trag in der Planung ein, wie viele Lkw mitfahren. Dann erscheint hier ihr Ladeplan.','Lkw eintragen','konvoi');return;}
 if(!L.some(function(x){return lkwKey(x)===selL;}))selL=lkwKey(L[0]);
 host.innerHTML='<div class="lkwsel" role="group" aria-label="Lkw wählen">'+L.map(function(x){var k=lkwKey(x);return '<button type="button" data-lkw="'+k+'" aria-pressed="'+(k===selL)+'">'+FZSVG.lkw+'<span>'+esc(lkwName(x))+'</span></button>';}).join('')+'</div>'
  +'<div class="sum" id="palsum"></div><div class="ladeplan" id="palsvg"></div>';
 drawPalView();drawPalEditor();
}
function palFill(st){var sx=st.tot?palSexes(st):[];if(!st.tot)return '';if(sx.length>1){var a=[],w=8;sx.forEach(function(k,i){a.push(SXC[k]+' '+(i*w)+'px '+((i+1)*w)+'px');});return 'repeating-linear-gradient(45deg,'+a.join(',')+')';}return sx.length?SXC[sx[0]]:'var(--pal)';}
function palSum(){var lk=selL,tl=0,tu=0,used=0;for(var p=1;p<=PL;p++){var st=palStats(lk,p);tl+=st.tot;tu+=st.ab;if(st.tot)used++;}
 if($('palsum'))$('palsum').innerHTML='<div><b>'+tl+'</b><span>auf diesem Lkw geladen</span></div><div><b>'+tu+'</b><span>davon abgegeben</span></div><div><b class="'+(tl-tu<0?'neg':'')+'">'+(tl-tu)+'</b><span>noch verfügbar</span></div><div><b>'+used+' / '+PL+'</b><span>Stellplätze belegt</span></div>';}
var AGS={k:['K','Kita'],g:['G','Grundschule'],t:['T','Teens']};
function palTint(st){var sx=st.tot?palSexes(st):[];if(!sx.length)return {bar:'var(--pal)',bg:''};if(sx.length>1){var a=[],b=[],w=7;sx.forEach(function(k,i){a.push(SXC[k]+' '+(i*w)+'px '+((i+1)*w)+'px');b.push('color-mix(in srgb,'+SXC[k]+' 20%,var(--surface)) '+(i*w*2)+'px '+((i+1)*w*2)+'px');});return {bar:'repeating-linear-gradient(45deg,'+a.join(',')+')',bg:'repeating-linear-gradient(45deg,'+b.join(',')+')'};}return {bar:SXC[sx[0]],bg:'color-mix(in srgb,'+SXC[sx[0]]+' 18%,var(--surface))'};}
function palAges(st){var o=[];AG.forEach(function(a){var l=0,u=0;SX.forEach(function(v){l+=num(st.ld[v[0]+a[0]]);u+=num(st.u[v[0]+a[0]]);});if(l>0)o.push({k:a[0],r:l-u,l:l});});return o;}
function palCell(p){var st=palStats(selL,p),ratio=st.tot?Math.max(0,st.rem)/st.tot:0,neg=st.rem<0||Object.keys(st.u).some(function(k){return num(st.u[k])>num(st.ld[k]);});
 var tn=palTint(st),ag=palAges(st),agh='';
 if(ag.length===1)agh='<span class="pag"><i>'+AGS[ag[0].k][0]+'</i>'+AGS[ag[0].k][1]+'</span>';
 else if(ag.length)agh='<span class="pag">'+ag.map(function(a){return '<i>'+AGS[a.k][0]+'</i>'+Math.max(0,a.r);}).join(' ')+'</span>';
 return {st:st,neg:neg,bg:tn.bg,inner:(st.tot?'<span class="pstrip" style="background:'+tn.bar+'"></span>':'')+'<span class="pn">'+p+'</span>'+(st.tot?'<span class="pmain"><b class="pv">'+st.rem+'</b><small>/ '+st.tot+'</small></span>'+agh+'<span class="plev"><i style="width:'+Math.round(ratio*100)+'%;background:'+tn.bar+'"></i></span>':'<span class="pl">frei</span>')};}
function drawPalView(){
 if(!$('palsvg'))return;var h='<div class="ptruck"><div class="pcab" aria-hidden="true"><b class="pmir l"></b><b class="pmir r"></b><span class="pws"></span><span class="proof">Fahrerhaus</span><b class="pwh c1 l"></b><b class="pwh c1 r"></b><b class="pwh c2 l"></b><b class="pwh c2 r"></b></div><div class="pkupp" aria-hidden="true"></div><div class="ptrail"><b class="pwh t1 l"></b><b class="pwh t1 r"></b><b class="pwh t2 l"></b><b class="pwh t2 r"></b><b class="pwh t3 l"></b><b class="pwh t3 r"></b><div class="pgrid" role="group" aria-label="Ladeplan Auflieger 13,60 m mit 33 Stellplätzen, Führerhaus oben">';
 for(var p=1;p<=PL;p++){var c=palCell(p),st=c.st,ag=palAges(st),lab='Stellplatz '+p+': '+(st.tot?st.rem+' von '+st.tot+' Päckchen verfügbar'+(ag.length?', '+ag.map(function(a){return AGS[a.k][1]+' '+Math.max(0,a.r);}).join(', '):''):'frei');
  h+='<button type="button" class="pcell'+(c.neg?' neg':'')+(st.tot?' full':'')+(p===selP?' sel':'')+'" data-platz="'+p+'" style="'+(c.bg?'background:'+c.bg:'')+'" aria-expanded="'+(p===selP)+'" aria-label="'+lab+(p===selP?', schließen':'')+'">'+c.inner+'</button>';
 }
 h+='<div class="pfree">0,40 m frei</div></div></div><div class="prear" aria-hidden="true"><b class="ptl l"></b><span>Hecktüren</span><b class="ptl r"></b></div></div>';
 $('palsvg').innerHTML=h+'<div class="pallegend">'+SX.map(function(v){return '<span><i style="background:'+SXC[v[0]]+'"></i>'+v[1]+'</span>';}).join('')+'<span><i style="background:repeating-linear-gradient(45deg,'+SXC.j+' 0 6px,'+SXC.m+' 6px 12px,'+SXC.u+' 12px 18px)"></i>gemischt</span></div><div class="pallegend pagleg">'+AG.map(function(a){return '<span><b class="pagk">'+AGS[a[0]][0]+'</b>'+a[1]+'</span>';}).join('')+'<span class="small" style="display:inline">Balken unten: wie viel noch da ist.</span></div>';
 palSum();
}
function drawPalEditor(){
 var ed=$('paled');if(!ed)return;
 if(!selP){ed.innerHTML='';return;}
 var st=palStats(selL,selP),dis=palEditable()?'':' disabled',x=lkwList().find(function(v){return lkwKey(v)===selL;});
 var nr0=S.paletten[selL]&&S.paletten[selL][selP]&&S.paletten[selL][selP].nr;var h='<div class="palx"><div class="stl"><b>Stellplatz '+selP+(nr0?' · Palette '+esc(nr0):'')+(x?' · '+esc(lkwName(x)):'')+'</b></div>';
 h+='<div class="scroll"><table class="pt"><tr><th></th>'+SX.map(function(v){return '<th><i style="display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px;background:'+SXC[v[0]]+'"></i>'+v[1]+'</th>';}).join('')+'</tr>';
 AG.forEach(function(a){h+='<tr><th>'+a[1]+'</th>'+SX.map(function(v){var k=v[0]+a[0],l=num(st.ld[k]),u=num(st.u[k]),r=l-u;
  return '<td><input type="number" min="0" id="pal-'+k+'" data-pal="'+k+'" aria-label="Geladen '+v[1]+' '+a[1]+'" value="'+(l||'')+'"'+dis+'><small class="'+(r<0?'neg':'')+'">'+(u?r+' verfügbar, '+u+' abgegeben':(l?l+' verfügbar':''))+'</small></td>';}).join('')+'</tr>';});
 h+='</table></div>';
 var ab=S.abgaben.filter(function(a){return a.lkw===selL&&num(a.platz)===selP;});
 h+='<p class="small" style="margin-top:8px">'+(palEditable()?'In die Felder trägst du ein, wie viele Päckchen geladen sind. ':'')+(ab.length?'Abgaben von diesem Stellplatz: '+ab.map(function(a){return esc((a.datum||'')+' '+(a.ort||''))+' ('+sumObj(a.pk)+')';}).join(', '):'Noch keine Abgabe von diesem Stellplatz.')+'</p>';
 h+='<div class="row"><button type="button" class="primary" data-act="palabg">Abgabe von Stellplatz '+selP+' erfassen</button></div></div>';
 ed.innerHTML=h;
}
$('ladeplan').addEventListener('click',function(e){
 var t=e.target,b=t.closest('[data-lkw]');if(b){selL=b.dataset.lkw;selP=0;drawLadeplan();return;}
 var g=t.closest('[data-platz]');if(g){var np=+g.dataset.platz;selP=selP===np?0:np;drawPalView();drawPalEditor();var oc=document.querySelector('#palsvg .pdet');if(oc)oc.scrollIntoView({block:'nearest',behavior:'smooth'});var f=document.querySelector('#palsvg [data-platz="'+np+'"]');if(f)f.focus({preventScroll:true});return;}
 if(t.dataset.act==='palclose'){selP=0;drawPalView();drawPalEditor();return;}
 if(t.dataset.act==='palabg'){var a={id:rid(),ort:T().ziel.name||'',datum:entryDate(),pk:{},von:C.user?meTag():'',lkw:selL,platz:selP};S.abgaben.push(a);touch('abgabe:'+a.id);drawAbg();calcPk();var el=document.querySelector('.abg[data-id="'+a.id+'"]');if(el){el.scrollIntoView({behavior:'smooth',block:'center'});var f=el.querySelector('input[data-p]');if(f)f.focus({preventScroll:true});}}
});
$('ladeplan').addEventListener('input',function(e){var k=e.target.dataset.pal;if(!k||!selP||!palEditable())return;
 var L=S.paletten[selL]||(S.paletten[selL]={}),P=L[selP]||(L[selP]={pk:{}});P.pk[k]=num(e.target.value);
 touch('bestand');palSum();var oh=document.querySelector('#palsvg .pcell.sel');if(oh){var cc=palCell(selP);oh.innerHTML=cc.inner;oh.style.background=cc.bg||'';}calcPk();var st=palStats(selL,selP),l=num(st.ld[k]),u=num(st.u[k]),sm=e.target.nextElementSibling;if(sm){sm.textContent=u?(l-u)+' verfügbar, '+u+' abgegeben':(l?l+' verfügbar':'');sm.className=l-u<0?'neg':'';}});
function calcPk(){
 var used={};S.abgaben.forEach(function(a){for(var k in a.pk)used[k]=(used[k]||0)+num(a.pk[k]);});
 var best=loadedByCat(),tot=sumObj(best),ab=sumObj(used),rem=tot-ab,pt=sumObj(palAll()),nz=tot-pt;
 $('psum').innerHTML='<div><b>'+tot+'</b><span>geladen'+(sumObj(S.bestand)?'':(pt?' (aus dem Ladeplan)':''))+'</span></div><div><b>'+ab+'</b><span>abgegeben in '+plural(S.abgaben.filter(a=>sumObj(a.pk)>0).length,'Abgabe','Abgaben')+'</span></div><div><b class="'+(rem<0?'neg':'')+'">'+rem+'</b><span>noch an Bord</span></div>'
  +(pt?'<div><b>'+pt+'</b><span>auf Stellplätze verteilt</span></div>'+(sumObj(S.bestand)?'<div><b class="'+(nz<0?'neg':'')+'">'+nz+'</b><span>'+(nz<0?'mehr verteilt als laut Ladeliste geladen':'noch keinem Stellplatz zugeordnet')+'</span></div>':''):'');
 var bs=$('bestsum');if(bs)bs.textContent=tot?'Zusammen '+tot+' Päckchen geladen.':'';
 var h='<div class="scroll"><table class="pt pr"><tr><th></th>'+SX.map(function(x){return '<th><span class="sxd sx-'+x[0]+'"></span>'+x[1]+'</th>';}).join('')+'</tr>';
 AG.forEach(function(a){h+='<tr><th>'+a[1]+'</th>'+SX.map(function(x){var k=x[0]+a[0],b=num(best[k]),u=used[k]||0,r=b-u;
  return '<td><span class="big '+(r<0?'neg':'')+'">'+r+'</span><i class="pbar sx-'+x[0]+'"><i style="width:'+(b>0?Math.max(0,Math.min(100,Math.round(r/b*100))):0)+'%"></i></i>'+(b?'<small>'+b+' gel. · '+u+' abg.</small>':'')+'</td>';}).join('')+'</tr>';});
 $('rest').innerHTML=h+'</table></div>';
}

/* ---------- Tankprotokoll ---------- */
var TKWAS=[['D','Diesel'],['B','Benzin'],['A','AdBlue'],['M','Maut'],['S','Sonstiges']],TKWAEH=['EUR','BGN','RON','MDL','UAH','PLN','ALL','HUF','RSD','CZK','MKD','BAM'],TKPAY=[['Tankpool','Tankpool'],['DKV','DKV'],['bar','Barkasse'],['Kredit','Private Kreditkarte'],['BarPrivat','Privat bar'],['Org','Org.-Karte'],['Privat','Privat']];
var tkSel='';
function vehKey(x){return x.t+x.i;}
function tkPre(){return bTourSel()?regionOf()+'|'+S.tour+'#':'';}
function tkKeyOf(x){return tkPre()+vehKey(x);}
function tankOf(k){return S.tank[k]||null;}
function tankHas(t){return !!(t&&(t.kmA||t.kmE||(t.rows&&t.rows.length)));}
function opts(list,cur,empty){return (empty!=null?'<option value="">'+empty+'</option>':'')+list.map(function(o){var v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return '<option value="'+esc(v)+'"'+(cur===v?' selected':'')+'>'+esc(l)+'</option>';}).join('');}
function tankSum(t){var cur={},lit=0;(t&&t.rows||[]).forEach(function(r){if(num(r.betrag))cur[r.waeh||'EUR']=(cur[r.waeh||'EUR']||0)+num(r.betrag);if(r.was==='D'||r.was==='B')lit+=num(r.menge);});
 var km=t&&num(t.kmE)&&num(t.kmA)?num(t.kmE)-num(t.kmA):0;
 var nE=(t&&t.rows||[]).length;return '<div><b>'+nE+'</b><span>'+(nE===1?'Eintrag':'Einträge')+'</span></div><div><b>'+(Math.round(lit*10)/10).toLocaleString('de-DE')+' l</b><span>Diesel und Benzin</span></div>'
  +(Object.keys(cur).length?Object.keys(cur).map(function(c){return '<div><b>'+cur[c].toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+esc(c)+'</b><span>Summe</span></div>';}).join(''):'<div><b>0,00</b><span>Summe</span></div>')
  +(km?'<div><b>'+km.toLocaleString('de-DE')+' km</b><span>gefahren</span></div>':'');}
var TKI={D:'fuel',B:'fuel',A:'drop',M:'road',S:'receipt'};
function tkLab(v,L){var o=L.find(function(x){return x[0]===v;});return o?o[1]:'';}
function tkAmt(r){return num(r.betrag)?num(r.betrag).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+(r.waeh||'EUR'):'';}
function tkHead(r){return {k:[dde(r.datum),r.land].filter(Boolean).join(' · ')||'Datum offen',n:[r.firma,r.ort].filter(Boolean).join(', ')||'Tankstelle offen',
 m:[tkLab(r.was,TKWAS),num(r.menge)?String(r.menge).replace('.',',')+(r.was==='D'||r.was==='B'||r.was==='A'?' l':''):'',num(r.km)?'km '+num(r.km).toLocaleString('de-DE'):'',tkLab(r.bez,TKPAY)].filter(Boolean).join(' · ')};}
function tkHeadSet(el,r){var hd=tkHead(r),q=function(a){return el.querySelector(a);};q('[data-tk]').textContent=hd.k;var n=q('[data-tn]');n.textContent=hd.n;n.classList.toggle('open',!(r.firma||r.ort));q('[data-tm]').textContent=hd.m;q('[data-ta]').textContent=tkAmt(r);
 var d=q('.stdot');d.className='stdot tk-'+(r.was||'D');d.innerHTML=i2(TKI[r.was]||'fuel');}
function drawTank(){
 var host=$('tank');if(!host)return;var V=fzRows();
 if(!V.length){host.innerHTML=emptyBox('fuel','Noch keine Fahrzeuge','Trag in der Planung die Fahrzeuge ein. Dann bekommt jedes ein Tankprotokoll.','Fahrzeuge eintragen','konvoi');return;}
 tkMigrate();var hs=tkScopeHtml();if(tkAll){host.innerHTML=hs+tkAllHtml();return;}
 if(!V.some(function(x){return tkKeyOf(x)===tkSel;}))tkSel=tkKeyOf(V[0]);
 var v=V.find(function(x){return tkKeyOf(x)===tkSel;}),t=tankOf(tkSel)||{kmA:'',kmE:'',rows:[]},tm=v.o.team?teamById(v.o.team):null;
 var h=hs+'<div class="lkwsel vsel" role="group" aria-label="Fahrzeug wählen">'+V.map(function(x){var k=tkKeyOf(x),n=(tankOf(k)&&tankOf(k).rows||[]).length;return '<button type="button" data-veh="'+k+'" aria-pressed="'+(k===tkSel)+'">'+FZSVG[x.t]+'<span>'+esc(x.o.ruf||x.lab)+'</span>'+(n?'<em>'+n+'</em>':'')+'</button>';}).join('')+'</div>';
 h+='<div class="tkcar">'+FZSVG[v.t]+'<div class="stt"><span class="stk">'+esc(tourLabel()||'Tour offen')+'</span><b class="stn">'+esc(v.o.ruf||v.lab)+(tm&&tm.name?' · '+esc(tm.name):'')+'</b>'+(v.o.kz?'<span class="fzkz">'+esc(v.o.kz)+'</span>':'<span class="stm">Kennzeichen in der Planung eintragen</span>')+'</div></div>';
 h+='<div class="g2 tkkm"><div><label for="tk-kmA">km bei Übernahme</label><input id="tk-kmA" type="number" min="0" inputmode="numeric" data-tf="kmA" value="'+esc(t.kmA||'')+'"></div><div><label for="tk-kmE">km bei Abgabe</label><input id="tk-kmE" type="number" min="0" inputmode="numeric" data-tf="kmE" value="'+esc(t.kmE||'')+'"></div></div>';
 h+='<div class="sum" id="tksum">'+tankSum(t)+'</div>';
 h+='<div id="fuelSummary">'+fuelSummary(t)+'</div><button type="button" data-fuel-import>Tankbelege einlesen</button>';h+='<h3 class="rbh2">Einträge</h3>';
 h+=(t.rows&&t.rows.length?'<div class="tklist">'+t.rows.map(function(r){var b='tk-'+r.id+'-',hd=tkHead(r);
  return '<div class="tkc" data-row="'+r.id+'"><div class="stl"><span class="stdot tk-'+(r.was||'D')+'">'+i2(TKI[r.was]||'fuel')+'</span><span class="stt"><span class="stk" data-tk>'+esc(hd.k)+'</span><b class="stn'+(r.firma||r.ort?'':' open')+'" data-tn>'+esc(hd.n)+'</b><span class="stm" data-tm>'+esc(hd.m)+'</span></span><span class="tkamt" data-ta>'+esc(tkAmt(r))+'</span></div>'
   +'<div class="stbody"><div class="tkwas" role="group" aria-label="Was">'+TKWAS.map(function(o){return '<button type="button" class="stty tk-'+o[0]+'" data-twas="'+o[0]+'" aria-pressed="'+(r.was===o[0])+'">'+i2(TKI[o[0]])+o[1]+'</button>';}).join('')+'</div>'
   +'<div class="tkg"><div><label for="'+b+'datum">Datum</label><input type="date" id="'+b+'datum" data-rf="datum" value="'+esc(r.datum||'')+'"></div><div><label for="'+b+'km">km-Stand</label><input type="number" min="0" inputmode="numeric" id="'+b+'km" data-rf="km" value="'+esc(r.km||'')+'"></div>'
   +'<div class="w2"><label for="'+b+'firma">Tankgesellschaft</label><input id="'+b+'firma" data-rf="firma" value="'+esc(r.firma||'')+'" placeholder="z. B. OMV"></div>'
   +'<div><label for="'+b+'land">Land</label><input id="'+b+'land" data-rf="land" class="kz" maxlength="3" value="'+esc(r.land||'')+'" placeholder="RO"></div><div><label for="'+b+'ort">Ort</label><input id="'+b+'ort" data-rf="ort" value="'+esc(r.ort||'')+'"></div>'
   +'<div><label for="'+b+'menge">Menge</label><input type="number" min="0" step="any" inputmode="decimal" id="'+b+'menge" data-rf="menge" value="'+esc(r.menge||'')+'"></div><div><label for="'+b+'betrag">Betrag</label><input type="number" min="0" step="0.01" inputmode="decimal" id="'+b+'betrag" data-rf="betrag" value="'+esc(r.betrag||'')+'"></div>'
   +'<div><label for="'+b+'waeh">Währung</label><select id="'+b+'waeh" data-rf="waeh">'+opts(TKWAEH,r.waeh||'EUR')+'</select></div></div>'
   +'<label style="margin-top:10px">Bezahlt mit</label><div class="chipsel" role="group" aria-label="Bezahlt mit">'+TKPAY.map(function(o){return '<button type="button" data-tpay="'+o[0]+'" aria-pressed="'+(r.bez===o[0])+'">'+esc(o[1])+'</button>';}).join('')+'</div>'
   +fuelControls(r)+'<div class="stact"><span class="sp"></span><button type="button" class="mini danger" data-tkdel="'+r.id+'">'+i2('trash')+'Löschen</button></div></div></div>';}).join('')+'</div>':emptyBox('fuel','Noch nicht getankt','Jede Tankfüllung mit Liter, Betrag und km-Stand eintragen.','Ersten Tankeintrag','#tkadd','tkadd'));
 h+='<button type="button" class="stadd" id="tkadd"><span class="stins">+</span>Tankeintrag hinzufügen</button>';
 host.innerHTML=h;
}
function tankEnsure(){var t=S.tank[tkSel];if(!t)t=S.tank[tkSel]={kmA:'',kmE:'',rows:[]};if(!t.rows)t.rows=[];var v=fzRows().find(function(x){return tkKeyOf(x)===tkSel;});if(v){t.lab=v.o.ruf||v.lab;t.kz=v.o.kz||'';t.ty=v.t;}return t;}
function tankTouch(){var t=S.tank[tkSel];if(t&&!tankHas(t))delete S.tank[tkSel];touch('tank:'+tkSel);if($('fuelSummary'))$('fuelSummary').innerHTML=fuelSummary(t||{});var su=$('tksum');if(su)su.innerHTML=tankSum(S.tank[tkSel]);}
$('tank').addEventListener('click',function(e){var t=e.target,bt=t.closest&&t.closest('button');if(bt)t=bt;
 var tc=t.closest('[data-row]');if(t.hasAttribute('data-fuel-import')){openPanel('auslagen',true);$('abr').querySelector('[data-bulk]')?.click();return}if(tc&&t.hasAttribute('data-fuel-link'))return fuelTransfer(tc.dataset.row);if(tc&&t.hasAttribute('data-full')){fuelLookup(tc.dataset.row).row.full=t.checked;tankTouch();return}if(tc&&(t.dataset.twas||t.dataset.tpay)){var tk0=tankEnsure(),r0=tk0.rows.find(function(x){return x.id===tc.dataset.row;});if(!r0)return;
  if(t.dataset.tpay&&r0.bez===t.dataset.tpay&&fuelPartner(r0.id))return toast('Bitte eine andere Zahlungsart wählen.');if(t.dataset.twas)r0.was=t.dataset.twas;else r0.bez=r0.bez===t.dataset.tpay?'':t.dataset.tpay;
  t.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===t&&(t.dataset.twas?true:r0.bez===t.dataset.tpay)));});tankTouch();tkHeadSet(tc,r0);fuelChange(r0);return;}
 if(t.dataset.veh){tkSel=t.dataset.veh;drawTank();return;}
 if(t.id==='tkadd'){var tk=tankEnsure(),last=tk.rows[tk.rows.length-1],r={id:rid(),datum:entryDate(),firma:'',land:last?last.land:'',ort:'',km:'',was:'D',menge:'',waeh:last?last.waeh:'EUR',betrag:'',bez:last?last.bez:'',von:C.user?meTag():''};tk.rows.push(r);tankTouch();drawTank();var f=$('tk-'+r.id+'-firma');if(f)f.focus();return;}
 if(t.dataset.tkdel){if(fuelPartner(t.dataset.tkdel))return toast('Zuerst in der Abrechnung die Verknüpfung lösen.');var tk2=tankEnsure();tk2.rows=tk2.rows.filter(function(r){return r.id!==t.dataset.tkdel;});tankTouch();drawTank();}
});
function tankInput(e){var t=e.target,tk;
 if(t.dataset.tf){tk=tankEnsure();tk[t.dataset.tf]=t.value;tankTouch();return;}
 var tr=t.closest('[data-row]');if(!tr||!t.dataset.rf)return;tk=tankEnsure();var r=tk.rows.find(function(x){return x.id===tr.dataset.row;});if(!r)return;
 r[t.dataset.rf]=t.dataset.rf==='land'?t.value.toUpperCase():t.value;tankTouch();tkHeadSet(tr,r);fuelChange(r);}
$('tank').addEventListener('input',function(e){if(e.target.tagName!=='SELECT')tankInput(e);});
$('tank').addEventListener('change',function(e){if(e.target.tagName==='SELECT')tankInput(e);});

/* ---------- Übernachtungen ---------- */
var UART=['Hotel','Pension','Einrichtung','Gemeindehaus','Privat','Sonstiges'];
function uTours(u){if(!Array.isArray(u.tours))u.tours=u.tour?[u.tour]:[];return u.tours;}
function uVis(u){var r=regionOf();if(!u.reg)return true;if(!r)return true;if(u.reg!==r)return false;var T=uTours(u);if(!S.tour||!T.length)return true;return T.some(tourIn);}
var uMselOpen='';
function uForHtml(u,id){var r=u.reg||regionOf(),T=r?(TOURS[r]||[]):[],sel=u.reg?uTours(u):[];if(!r)return '<div class="small">Gilt für alle Regionen. Für eine Zuordnung oben eine Region wählen.</div>';
 var sum=!u.reg?'alle Regionen':sel.length?sel.join(', '):'alle Touren '+r;
 return '<details class="msel" data-msel="'+u.id+'"'+(uMselOpen===u.id?' open':'')+'><summary aria-label="Touren auswählen" id="'+id+'-for"><span>'+esc(sum)+'</span></summary><div class="mselbox">'
  +'<label><input type="checkbox" data-utour="*"'+(u.reg&&!sel.length?' checked':'')+'>alle Touren '+esc(r)+'</label>'
  +T.map(function(t){return '<label><input type="checkbox" data-utour="'+esc(t)+'"'+(sel.indexOf(t)>=0?' checked':'')+'>'+esc(tourDisplay(t))+'</label>';}).join('')+'</div></details>';}
function uList(){return S.unterkuenfte.filter(uVis);}
function uById(id){return S.unterkuenfte.find(function(u){return u.id===id;});}
function splitNames(t){return String(t||'').split(/[,;\/\n]+/).map(function(x){return x.trim();}).filter(Boolean);}
function crewNames(){var out=[];fzRows().forEach(function(x){splitNames(x.o.leiter).concat(splitNames(x.o.crew)).forEach(function(n){if(out.indexOf(n)<0)out.push(n);});});(S.ohneFz||[]).forEach(function(n){if(out.indexOf(n)<0)out.push(n);});return out;}
function nights(u){var a=Date.parse(u.von),b=Date.parse(u.bis);return isNaN(a)||isNaN(b)?0:Math.max(0,Math.round((b-a)/86400000));}
function dde(d){var m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+'.'+m[2]+'.'+m[1]:'';}
function uZeitraum(u){var n=nights(u);return (u.von||u.bis)?(dde(u.von)||'?')+' bis '+(dde(u.bis)||'?')+(n?' · '+n+(n===1?' Nacht':' Nächte'):''):'';}
function uPool(u){var r=(u&&u.reg)||regionOf(),T=u?uTours(u):[],out=[],seen={},add=function(n,sub,rk){n=String(n||'').trim();var k=n.toLowerCase();if(!n||seen[k])return;seen[k]=1;out.push({n:n,sub:sub||'',rk:rk||0});};
 var M=S.mf;if(M&&M.p&&r)M.p.forEach(function(p){if(p.l!==r||p.st==='offen')return;var mine=T.length?T.indexOf(p.t)>=0:tourIn(p.t);add(p.n,[p.t?'Tour '+p.t:'',p.f].filter(Boolean).join(' · '),mine?0:1);});
 crewNames().forEach(function(n){add(n,'Besatzung',0);});bList().forEach(function(e){add(e.n,'Beitragsliste',1);});
 return out.sort(function(a,b){return a.rk-b.rk||a.n.localeCompare(b.n,'de');});}
function uNamePool(u){
 var region=u.reg||regionOf(),tours=uTours(u),names=new Map(),known=new Set();
 function include(n,t){
   var key=bKey(n);if(!key)return;
   known.add(key);
   if(!tours.length||tours.includes(t))names.set(key,n.trim());
 }
 ((S.mf&&S.mf.p)||[]).forEach(function(p){
   if(p.l===region&&p.st!=='offen')include(p.n,p.t);
 });
 function fallback(n,t){
   if(!known.has(bKey(n)))include(n,t||(S.tour==='*'?'':S.tour));
 }
 (S.beitrList||[]).forEach(function(e){
   var scope=(e.s||'').split('|');
   if(!scope[0]||scope[0]===region)fallback(e.n,scope[1]);
 });
 fzRows().forEach(function(x){
   splitNames(x.o.leiter).concat(splitNames(x.o.crew)).forEach(function(n){fallback(n,x.o.tour);});
 });
 (S.ohneFz||[]).forEach(function(n){fallback(n);});
 return Array.from(names.values()).sort(function(a,b){return a.localeCompare(b,'de');});
}
function uAssigned(u){var a=[];(u.zimmer||[]).forEach(function(z){[z.p1,z.typ==='EZ'?'':z.p2].forEach(function(n){n=(n||'').trim();if(n)a.push(n.toLowerCase());});});return a;}
function uFillList(u){}
function uStats(u){var dz=0,ez=0,pers=[],dup=[];(u.zimmer||[]).forEach(function(z){if(z.typ==='EZ')ez++;else dz++;[z.p1,z.typ==='EZ'?'':z.p2].forEach(function(n){n=(n||'').trim();if(!n)return;if(pers.indexOf(n)>=0){if(dup.indexOf(n)<0)dup.push(n);}else pers.push(n);});});
var assigned=new Set(pers.map(bKey)),open=uNamePool(u).filter(function(n){return !assigned.has(bKey(n));});return{dz:dz,ez:ez,pers:pers,dup:dup,open:open};}
function uSumHtml(u){var st=uStats(u);return st.dz+' Doppelzimmer, '+st.ez+' Einzelzimmer'+(st.ez?' (Aufpreis)':'')+', '+plural(st.pers.length,'Person','Personen')+' eingeteilt'+(st.dup.length?'<span class="wn">Doppelt eingeteilt: '+esc(st.dup.join(', '))+'</span>':'')+(st.open.length?'<span class="small">Noch ohne Zimmer: '+esc(st.open.join(', '))+'</span>':'');}
var UIC={Hotel:'M3 21V4h11v17M14 9h7v12M6.5 7.5h2M6.5 11h2M6.5 14.5h2M17 12.5h1.5M17 16h1.5M2 21h20',Pension:'M3 11l9-7 9 7M5 10v11h14V10M10 21v-5h4v5',
 Einrichtung:'M3 21h18M5 21V9l7-5 7 5v12M9.5 21v-5h5v5M10 11h4',Gemeindehaus:'M12 2.5v4M10 4.5h4M5 21V11.5l7-5 7 5V21M10 21v-4a2 2 0 0 1 4 0v4M3 21h18',
 Privat:'M3 11l9-7 9 7M5 10v11h14V10M12 18s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6',Sonstiges:'M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3'};
function uIco(a){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(UIC[a]||UIC.Hotel)+'"/></svg>';}
function dsh(d){var m=String(d||'').match(/^\d{4}-(\d{2})-(\d{2})$/);return m?m[2]+'.'+m[1]+'.':'';}
function uMeta(u){var st=uStats(u),n=nights(u),p=[];if(u.von||u.bis)p.push((dsh(u.von)||'?')+' – '+(dsh(u.bis)||'?')+(n?' · '+n+(n===1?' Nacht':' Nächte'):''));
 var zr=st.dz+st.ez;if(zr)p.push(zr+(zr===1?' Zimmer':' Zimmer')+' · '+st.pers.length+(st.pers.length===1?' Person':' Personen'));return p.join(' · ')||'Zeitraum und Zimmer offen';}
var BEDI='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18V8M3 14h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/></svg>',BED1='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18V8M5 14h14v4M19 14v-2.5A2.5 2.5 0 0 0 16.5 9H10v5M8 12.5a1.2 1.2 0 1 0 0-2.4"/></svg>';
function drawUnterkunft(){
 var host=$('uedit');if(!host)return;
 var UL=uList(),hid=S.unterkuenfte.length-UL.length;
 host.innerHTML=(UL.length?UL.map(function(u,ui){var id='u-'+u.id,art=u.art||'Hotel';
  var h='<div class="ubox" data-u="'+u.id+'"><div class="stl"><span class="stdot udot">'+uIco(art)+'</span><span class="stt"><span class="stk">'+esc(art)+' · '+(ui+1)+'</span><b class="stn'+(u.name?'':' open')+'">'+esc(u.name||'Unterkunft wählen')+'</b><span class="stm" data-umeta>'+esc(uMeta(u))+'</span></span></div>'
  +'<div class="stbody">'
  +'<div class="uarts" role="group" aria-label="Art der Unterkunft">'+UART.map(function(a){return '<button type="button" class="stty uart" data-uart="'+a+'" aria-pressed="'+(art===a)+'">'+uIco(a)+'<span>'+esc(a)+'</span></button>';}).join('')+'</div>'
  +'<label for="'+id+'-name">Unterkunft oder Adresse suchen</label><div class="line"><input id="'+id+'-name" data-uf="name" value="'+esc(u.name||'')+'" placeholder="z. B. Hotel Rila, Sofia"><button type="button" data-uact="search">Suchen</button></div><div class="res"></div>'
  +'<div class="ex"><div><label for="'+id+'-von">Anreise</label><input type="date" id="'+id+'-von" data-uf="von" value="'+esc(u.von||'')+'"></div><div><label for="'+id+'-bis">Abreise</label><input type="date" id="'+id+'-bis" data-uf="bis" value="'+esc(u.bis||'')+'"></div></div>'
  +'<div style="margin-top:10px"><span class="small">Gilt für</span>'+uForHtml(u,id)+'</div>'
  +'<details class="stmore"'+(u.tel||u.addr||u.hinweis?' open':'')+'><summary>Telefon, Adresse und Hinweise</summary>'
  +'<div class="ex"><div><label for="'+id+'-tel">Telefon</label><input id="'+id+'-tel" type="tel" data-uf="tel" value="'+esc(u.tel||'')+'"></div><div><label for="'+id+'-addr">Adresse</label><input id="'+id+'-addr" data-uf="addr" value="'+esc(u.addr||'')+'" placeholder="Straße, PLZ Ort, Land"></div></div>'
  +'<div style="margin-top:8px"><label for="'+id+'-hin">Hinweise (Check-in, Frühstück, Parken der Fahrzeuge)</label><input id="'+id+'-hin" data-uf="hinweis" value="'+esc(u.hinweis||'')+'"></div></details>'
  +(u.lat!=null?'<div class="stmap">'+mapBox('u'+u.id,false,'Karte '+(u.name||'Unterkunft'))+'</div>':'');
  h+='<h3 class="grp" style="margin-top:16px">Zimmer</h3>'+(u.zimmer.length?'<div class="zgrid">'
   +u.zimmer.map(function(z){var b=id+'-z'+z.id+'-',ez=z.typ==='EZ';return '<div class="zcard'+(ez?' ez':'')+'" data-z="'+z.id+'"><div class="zhd"><span class="zico" aria-hidden="true">'+(ez?BED1:BEDI)+'</span><input class="znr" id="'+b+'nr" data-zf="nr" value="'+esc(z.nr||'')+'" placeholder="Zimmer-Nr." aria-label="Zimmernummer"><button type="button" class="zx" data-zdel="'+z.id+'" aria-label="Zimmer löschen">✕</button></div>'
    +'<div class="seg zt" role="group" aria-label="Zimmerart"><button type="button" data-ztyp="DZ" aria-pressed="'+!ez+'">Doppelzimmer</button><button type="button" data-ztyp="EZ" aria-pressed="'+ez+'">Einzelzimmer</button></div>'
    +'<input id="'+b+'p1" data-zf="p1" autocomplete="off" value="'+esc(z.p1||'')+'" placeholder="Person 1" aria-label="Person 1" aria-autocomplete="list">'
    +(ez?'':'<input id="'+b+'p2" data-zf="p2" autocomplete="off" value="'+esc(z.p2||'')+'" placeholder="Person 2" aria-label="Person 2" aria-autocomplete="list">')
    +'<input class="zbem" id="'+b+'bem" data-zf="bem" value="'+esc(z.bem||'')+'" placeholder="Bemerkung" aria-label="Bemerkung"></div>';}).join('')+'</div>':'<p class="mute small">Noch keine Zimmer eingeteilt.</p>')
+'<p class="zsum" data-zsum>'+uSumHtml(u)+'</p>'
   +'<div class="zadds"><button type="button" class="zaddt" data-zadd="DZ">'+BEDI+'<span>+ Doppelzimmer</span></button><button type="button" class="zaddt" data-zadd="EZ">'+BED1+'<span>+ Einzelzimmer</span></button></div>'
   +'<div class="stact"><button type="button" class="mini" data-uact="up" aria-label="Unterkunft nach oben">↑</button><button type="button" class="mini" data-uact="down" aria-label="Unterkunft nach unten">↓</button><span class="sp"></span><button type="button" class="mini danger" data-uact="del">Unterkunft löschen</button></div></div></div>';
  return h;}).join(''):emptyBox('pin','Noch keine Unterkunft','Hotels mit Nächten und Zimmern. Die App schlägt sie passend zu den Zielen vor.','Unterkunft hinzufügen','#addunterkunft','addunterkunft'))+(hid?'<p class="small">'+hid+(hid===1?' weitere Unterkunft gehört zu einer anderen Region oder Tour und wird':' weitere Unterkünfte gehören zu anderen Regionen oder Touren und werden')+' beim Wechsel dorthin angezeigt.</p>':'');
 cardLabels(host);ensureMapsSoon();
}
function uOf(t){var w=t.closest('[data-u]');return w?uById(w.dataset.u):null;}
function uChanged(u,el,redrawMap){touch('unterkunft');uFillList(u);if(el){var bx0=el.closest('.ubox'),sm=bx0.querySelector('[data-zsum]');if(sm)sm.innerHTML=uSumHtml(u);var mt0=bx0.querySelector('[data-umeta]');if(mt0)mt0.textContent=uMeta(u);}renderRoadbookSoon();if(redrawMap)ensureMapsSoon();}
$('uedit').addEventListener('input',function(e){var t=e.target,u=uOf(t);if(!u)return;
 if(t.dataset.utour!=null){var r=u.reg||regionOf();if(!r)return;u.reg=r;var T=uTours(u),v=t.dataset.utour;
  if(v==='*'){u.tours=[];}else{var i2=T.indexOf(v);if(t.checked&&i2<0)T.push(v);if(!t.checked&&i2>=0)T.splice(i2,1);}u.tour='';
  uMselOpen=u.id;touch('unterkunft');setTimeout(drawUnterkunft,0);renderRoadbookSoon();return;}
 if(t.dataset.uf){u[t.dataset.uf]=t.value;uChanged(u,t);var bx=t.closest('.ubox');if(bx){var nm=bx.querySelector('.stn');if(nm&&t.dataset.uf==='name'){nm.textContent=t.value||'Unterkunft wählen';nm.classList.toggle('open',!t.value);}var mt=bx.querySelector('[data-umeta]');if(mt)mt.textContent=uMeta(u);}return;}
 if(t.dataset.uteam){var i=u.teams.indexOf(t.dataset.uteam);if(t.checked&&i<0)u.teams.push(t.dataset.uteam);if(!t.checked&&i>=0)u.teams.splice(i,1);touch('unterkunft');keepFocus(drawUnterkunft);renderRoadbookSoon();return;}
 var tr=t.closest('[data-z]');if(!tr||!t.dataset.zf)return;var z=u.zimmer.find(function(x){return x.id===tr.dataset.z;});if(!z)return;
 z[t.dataset.zf]=t.value;if(t.dataset.zf==='typ'){if(z.typ==='EZ')z.p2='';touch('unterkunft');keepFocus(drawUnterkunft);renderRoadbookSoon();return;}uChanged(u,t);});
$('uedit').addEventListener('change',function(e){if(e.target.tagName==='SELECT'&&e.target.dataset.zf==='typ'){var ev=new Event('input',{bubbles:true});e.target.dispatchEvent(ev);}});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.msel'))return;var o=document.querySelectorAll('.msel[open]');for(var k=0;k<o.length;k++)o[k].open=false;uMselOpen='';});
$('uedit').addEventListener('toggle',function(e){var d=e.target;if(d.classList&&d.classList.contains('msel'))uMselOpen=d.open?d.dataset.msel:(uMselOpen===d.dataset.msel?'':uMselOpen);},true);
$('uedit').addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.dataset.uf==='name'){e.preventDefault();uSearch(uOf(e.target),e.target.closest('.ubox'));}});
$('uedit').addEventListener('click',function(e){var t=e.target.closest('button')||e.target,u=uOf(t);if(!u)return;
 if(t.dataset.uart){if(u.art===t.dataset.uart)return;u.art=t.dataset.uart;touch('unterkunft');keepFocus(drawUnterkunft);renderRoadbookSoon();return;}
 if(t.dataset.ztyp){var zc=t.closest('[data-z]'),zz=zc&&u.zimmer.find(function(x){return x.id===zc.dataset.z;});if(!zz||zz.typ===t.dataset.ztyp)return;zz.typ=t.dataset.ztyp;if(zz.typ==='EZ'){zz.p2='';if(!zz.bem)zz.bem='Aufpreis';}else if(zz.bem==='Aufpreis')zz.bem='';touch('unterkunft');keepFocus(drawUnterkunft);renderRoadbookSoon();return;}
 var hb=t.closest('[data-hit]');if(hb){var d=hb.closest('.res')._hits[+hb.dataset.hit];u.name=d.name;if(d.addr)u.addr=d.addr;u.lat=Math.round(d.lat*1e6)/1e6;u.lon=Math.round(d.lon*1e6)/1e6;touch('unterkunft');drawUnterkunft();renderRoadbook();return;}
 if(t.dataset.uact==='search'){uSearch(u,t.closest('.ubox'));return;}
 if(t.dataset.zadd){u.zimmer.push({id:rid(),nr:'',typ:t.dataset.zadd,p1:'',p2:'',bem:t.dataset.zadd==='EZ'?'Aufpreis':''});touch('unterkunft');drawUnterkunft();renderRoadbook();var rows=document.querySelectorAll('[data-u="'+u.id+'"] [data-z]');if(rows.length){var f=rows[rows.length-1].querySelector('[data-zf="p1"]');if(f)f.focus();}return;}
 if(t.dataset.zdel){u.zimmer=u.zimmer.filter(function(z){return z.id!==t.dataset.zdel;});touch('unterkunft');drawUnterkunft();renderRoadbook();return;}
 var a=t.dataset.uact,L=S.unterkuenfte,i=L.indexOf(u);
 if(a==='del'){L.splice(i,1);}else if(a==='up'||a==='down'){var VL=uList(),vi=VL.indexOf(u),nb=VL[vi+(a==='up'?-1:1)];if(!nb)return;var k=L.indexOf(nb);L[i]=nb;L[k]=u;}else return;
 touch('unterkunft');drawUnterkunft();renderRoadbook();});
async function uSearch(u,el){if(!u)return;var q=(u.name||u.addr||'').trim(),box=el.querySelector('.res');if(!q)return;
 var cc=parseCoord(q);if(cc){u.lat=cc[0];u.lon=cc[1];touch('unterkunft');drawUnterkunft();renderRoadbook();return;}
 box.textContent='Suche …';try{var r=await placeSearch(q,T().ziel&&T().ziel.lat!=null?[T().ziel.lat,T().ziel.lon]:null);if(!r.length){box.textContent='Kein Treffer. Mit Ort ergänzen oder die Adresse eingeben und suchen.';return;}box._hits=r;box.innerHTML=hitsHtml(r,null);}catch(err){box.innerHTML='<span class="err small">'+esc(netMsg(err))+'</span>';}}
$('addunterkunft').addEventListener('click',function(){var vis=uList(),last=vis[vis.length-1];var u={reg:regionOf(),tour:'',tours:(S.tour&&S.tour!=='*')?[S.tour]:[],id:rid(),name:'',art:'Hotel',addr:'',tel:'',lat:null,lon:null,von:last?last.bis:'',bis:'',teams:[],hinweis:'',zimmer:[]};S.unterkuenfte.push(u);touch('unterkunft');drawUnterkunft();renderRoadbook();var f=$('u-'+u.id+'-name');if(f){f.scrollIntoView({behavior:'smooth',block:'center'});f.focus({preventScroll:true});}});
var ZAC={el:null,inp:null,list:[],i:0,pick:null};
function zacHide(){if(ZAC.el)ZAC.el.hidden=true;ZAC.inp=null;}
function zacMatch(n,q){var k=n.toLowerCase();return k.indexOf(q)===0||k.split(/[\s-]+/).some(function(w){return w.indexOf(q)===0;});}
function zacOpen(inp,L,empty,pick){if(!ZAC.el){ZAC.el=document.createElement('ul');ZAC.el.className='zac';ZAC.el.setAttribute('role','listbox');ZAC.el.id='zac';document.body.appendChild(ZAC.el);
  ZAC.el.addEventListener('mousedown',function(e){e.preventDefault();var li=e.target.closest('li[data-i]');if(li)zacPick(+li.dataset.i);});}
 ZAC.inp=inp;ZAC.list=L.slice(0,40);ZAC.i=0;ZAC.pick=pick;
 ZAC.el.innerHTML=ZAC.list.length?ZAC.list.map(function(x,i){return '<li role="option" data-i="'+i+'" aria-selected="'+(i===0)+'"><b>'+esc(x.n)+'</b>'+(x.sub?'<span>'+esc(x.sub)+'</span>':'')+'</li>';}).join(''):'<li class="zacn">'+esc(empty)+'</li>';
 if(inp.id==='bPayName'){
   $('bSuggestions').appendChild(ZAC.el);ZAC.el.removeAttribute('style');
   ZAC.el.hidden=false;inp.setAttribute('aria-controls','zac');return;
 }
 if(ZAC.el.parentNode!==document.body)document.body.appendChild(ZAC.el);
 var r=inp.getBoundingClientRect();ZAC.el.style.left=Math.max(4,Math.min(r.left,document.body.clientWidth-Math.max(r.width,220)-4))+'px';ZAC.el.style.top=(r.bottom+4)+'px';ZAC.el.style.width=Math.max(r.width,220)+'px';ZAC.el.hidden=false;inp.setAttribute('aria-controls','zac');}
function zacMark(){[].forEach.call(ZAC.el.querySelectorAll('li[data-i]'),function(li,i){li.setAttribute('aria-selected',String(i===ZAC.i));if(i===ZAC.i)li.scrollIntoView({block:'nearest'});});}
function zacPick(i){var x=ZAC.list[i],inp=ZAC.inp,f=ZAC.pick;if(!x||!inp)return;zacHide();if(f)f(inp,x);}
document.addEventListener('keydown',function(e){var t=e.target;if(!ZAC.inp||t!==ZAC.inp||!ZAC.el||ZAC.el.hidden)return;var n=ZAC.list.length;
 if(e.key==='ArrowDown'&&n){e.preventDefault();ZAC.i=(ZAC.i+1)%n;zacMark();}else if(e.key==='ArrowUp'&&n){e.preventDefault();ZAC.i=(ZAC.i-1+n)%n;zacMark();}
 else if((e.key==='Enter'||e.key==='Tab')&&n&&t.value.trim()){if(e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();}zacPick(ZAC.i);}else if(e.key==='Escape'){zacHide();}},true);
document.addEventListener('focusout',function(e){if(e.target===ZAC.inp)setTimeout(function(){if(document.activeElement!==ZAC.inp)zacHide();},120);});
window.addEventListener('resize',zacHide);SCR.addEventListener('scroll',function(){if(ZAC.inp&&ZAC.el&&!ZAC.el.hidden){var r=ZAC.inp.getBoundingClientRect();ZAC.el.style.top=(r.bottom+4)+'px';}},{passive:true});
function zacShow(inp){var u=uOf(inp);if(!u)return;var q=inp.value.trim().toLowerCase();if(!q){zacHide();return;}
 var own=q,a=uAssigned(u),used={};a.forEach(function(n){used[n]=(used[n]||0)+1;});if(used[own])used[own]--;
 var P=uPool(u),L=P.filter(function(x){var k=x.n.toLowerCase();return !used[k]&&k!==own&&zacMatch(x.n,q);});
 zacOpen(inp,L,P.length?'Keine freie Person mit diesem Namen':'Keine Personen hinterlegt. Mitfahrerliste unter „Mitfahrer“ hochladen.',function(inp,x){inp.value=x.n;inp.dispatchEvent(new Event('input',{bubbles:true}));zacHide();
  var box=inp.closest('.ubox'),all=box?[].slice.call(box.querySelectorAll('[data-zf=p1],[data-zf=p2]')):[],k=all.indexOf(inp),nx=all.slice(k+1).find(function(f){return !f.value.trim();});if(nx)nx.focus();else inp.blur();});}
$('uedit').addEventListener('input',function(e){var t=e.target;if((t.dataset.zf==='p1'||t.dataset.zf==='p2')&&document.activeElement===t)zacShow(t);},false);
function uRoomsSorted(u){return (u.zimmer||[]).slice().sort(function(a,b){return String(a.nr||'').localeCompare(String(b.nr||''),'de',{numeric:true});});}

function cardLabels(root){if(!root)return;root.querySelectorAll('table.cards').forEach(function(tb){var hs=[].map.call(tb.querySelectorAll('thead th'),function(th){return th.textContent.trim();});tb.querySelectorAll('tbody tr').forEach(function(tr){[].forEach.call(tr.children,function(td,i){td.setAttribute('data-l',hs[i]||'');if(!hs[i]&&td.querySelector('button'))td.classList.add('wide');});});});}
/* ---------- Abrechnung (nur lokal) ---------- */
var ABRTPL=null;LIBS.abrtpl=['abrtpl.js','ABRTPL_DATA'];
var AKEY='roadbook-abrechnung';
var ABR_ROWS=[[' Geschäftsführung     ',' Konvoileitung   ',' Presse   ',' Papiere'],['  Team Zentrallager   ',' Team Funk      ',' Team Mitfahrerbetreuung'],[' Team Bulgarien          ',' Team Moldawien   ',' Team Rumänien Ost   ',' Team Albanien'],[' Team Rumänien West    ',' Team Ukraine  ',' Team Beklebung   ',' Team Polen']];
var ABR_ART=['Mitfahrerbeitrag','Hotel','Verpflegung','Diesel','Benzin','AdBlue','Brückenmaut','LKW Streckenmaut','PKW Vignette','Parkgebühr','Fähre','Material','Sonstiges'];
var ABR_CUR=[['EUR',1,'Euro'],['BGN',1.95583,'Lew – Bulgarien (Belege bis 2025, fester Kurs)'],['RON','','Leu – Rumänien'],['MDL','','Leu – Moldawien'],['UAH','','Hrywnja – Ukraine'],['PLN','','Złoty – Polen'],['ALL','','Lek – Albanien'],['HUF','','Forint – Ungarn'],['RSD','','Dinar – Serbien'],['CZK','','Krone – Tschechien'],['MKD','','Denar – Nordmazedonien'],['BAM','','Konvertible Mark – Bosnien und Herzegowina']];
var CUR_OLD={'Euro':'EUR','Leva':'BGN','Lew':'BGN'};
function curOf(r){var c=r.cur||'EUR';return CUR_OLD[c]||c;}
var ABR_MAX=24,ab={},abConfirm=false;
function akey(){return C.konvoi&&!C.owner?AKEY+'-gast-'+C.konvoi.id:AKEY;}
function abLoad(){try{ab=JSON.parse(localStorage.getItem(akey())||'null')||{};}catch(e){ab={};}if(!ab.rows)ab.rows=[];if(!ab.fn)ab.fn=[];if(!ab.belege)ab.belege=[];ab.rows.forEach(function(r){r.cur=curOf(r);});}
function abSave(){abStore();if(typeof abMark==='function')abMark();}
abLoad();
/* ---------- Belege (nur lokal: IndexedDB, Vorschaubild in localStorage) ---------- */
var BDB=null,BMEM={},bTarget='',bDelC='';
function bdb(){if(BDB)return BDB;BDB=new Promise(function(res,rej){try{var q=indexedDB.open('roadbook-belege',1);q.onupgradeneeded=function(){q.result.createObjectStore('files',{keyPath:'id'});};q.onsuccess=function(){res(q.result);};q.onerror=function(){rej(q.error);};}catch(e){rej(e);}});BDB.catch(function(){BDB=null;});return BDB;}
function bTx(mode,fn){return bdb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction('files',mode),rq=fn(tx.objectStore('files'));tx.oncomplete=function(){res(rq?rq.result:undefined);};tx.onerror=function(){rej(tx.error);};tx.onabort=function(){rej(tx.error||new Error('Speichern abgebrochen'));};});});}
async function bPut(o){try{await bTx('readwrite',function(st){return st.put(o);});delete BMEM[o.id];return true;}catch(e){BMEM[o.id]=o;return false;}}
async function bGetLocal(id){if(BMEM[id])return BMEM[id];try{return await bTx('readonly',function(st){return st.get(id);});}catch(e){return null;}}
async function bGet(id){var o=await bGetLocal(id);if(o&&o.data)return o;if(typeof abFetchFile==='function'){try{return await abFetchFile(id);}catch(e){}}return o;}
async function bDel(id){delete BMEM[id];try{await bTx('readwrite',function(st){return st.delete(id);});}catch(e){}}
async function bClear(){BMEM={};try{await bTx('readwrite',function(st){return st.clear();});}catch(e){}}
function kb(n){return n>=1048576?(n/1048576).toLocaleString('de-DE',{maximumFractionDigits:1})+' MB':Math.max(1,Math.round(n/1024))+' KB';}
function bImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){res({im:im,u:u});};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error('Bild kann nicht gelesen werden'));};im.src=u;});}
function cvJpg(cv,q){return new Promise(function(res,rej){cv.toBlob(function(b){b?res(b):rej(new Error('Bild konnte nicht umgewandelt werden'));},'image/jpeg',q);});}
function cvDraw(im,max,fill){var w=im.naturalWidth,h=im.naturalHeight,s=Math.min(1,max/Math.max(w,h)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(w*s));cv.height=Math.max(1,Math.round(h*s));var c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.drawImage(im,0,0,cv.width,cv.height);return cv;}
async function bAddFiles(files,pos){
 var msg=$('ab-msg'),ok=0,bad=[];
 for(var i=0;i<files.length;i++){var f=files[i];if(msg)msg.textContent='Beleg '+(i+1)+' von '+files.length+' wird verarbeitet …';
  try{var id=rid(),meta={id:id,pos:pos||'',name:f.name||'Foto',added:Date.now()},o={id:id};
   if(f.type==='application/pdf'||/\.pdf$/i.test(f.name||'')){
    if(f.size>15*1048576)throw new Error('PDF größer als 15 MB');
    var buf=await f.arrayBuffer();meta.type='pdf';meta.size=buf.byteLength;meta.pages=0;
    if(window.PDFLib){try{var pd=await PDFLib.PDFDocument.load(buf,{ignoreEncryption:true});meta.pages=pd.getPageCount();}catch(e){}}
    o.data=buf;o.mime='application/pdf';
   }else{
    var L=await bImg(f),cv=cvDraw(L.im,1800),jb=await cvJpg(cv,0.82);meta.type='img';meta.w=cv.width;meta.h=cv.height;meta.thumb=attachmentThumb(L.im);URL.revokeObjectURL(L.u);
    o.data=await jb.arrayBuffer();o.mime='image/jpeg';meta.size=o.data.byteLength;
   }
   meta.mem=!(await bPut(o));ab.belege.push(meta);ok++;
  }catch(e){bad.push((f.name||'Datei')+': '+(e.message||e));}
 }
 abSave();drawAbr();var m=$('ab-msg');
 if(m)m.innerHTML=(ok?'<span class="ok">'+ok+(ok===1?' Beleg':' Belege')+' hinzugefügt.</span> ':'')+(bad.length?'<span class="err">Nicht übernommen: '+esc(bad.join('; '))+'</span>':'')+(ab.belege.some(function(b){return b.mem;})?' <span class="err">Der Browser erlaubt hier keine dauerhafte Ablage, Belege bleiben nur bis zum Neuladen erhalten.</span>':'');
}
function bOrder(){var ix={};ab.rows.forEach(function(r,i){ix[r.id]=i;});return ab.belege.slice().sort(function(a,b){var x=a.pos in ix?ix[a.pos]:1e6,y=b.pos in ix?ix[b.pos]:1e6;return x-y||a.added-b.added;});}
function bCaption(b,rows=ab.rows){var i=rows.findIndex(function(r){return r.id===b.pos;});if(i<0)return {pos:'ohne Positionszuordnung',det:''};var r=rows[i],e=[];if(r.beleg!==''&&r.beleg!=null)e.push('Beleg-Nr. '+r.beleg);var d=dde(r.datum);if(d)e.push(d);if(r.art)e.push(r.art);if(r.bez)e.push(r.bez);if(r.betrag!=='')e.push(String(r.betrag).replace('.',',')+' '+curOf(r));return {pos:'Position '+(i+1),det:e.join(' · '),n:i+1};}
function drawBelege(){
 var h='<h3 id="ab-belege" class="abh">Belege</h3><p class="small">Beleg auf eine Position ziehen oder über die Auswahlliste zuordnen.</p><details class="hint"><summary>Hinweis zu Belegen</summary><p class="small">Quittungen fotografieren oder als Bild/PDF importieren. Sie werden in diesem Browser gespeichert'+(C.konvoi?' und verschlüsselt mit allen Eingeladenen geteilt':'')+' und im PDF als Anhang angefügt (nicht in der Excel-Datei).</p></details>';
 h+='<div class="row"><button type="button" class="primary" data-bpick="ab-cam">Beleg fotografieren</button><button type="button" data-bpick="ab-imp">Datei importieren</button><button type="button" data-bulk>Sammelimport</button></div>';
 h+='<input type="file" id="ab-cam" accept="image/*" capture="environment" class="vhf" tabindex="-1" aria-hidden="true"><input type="file" id="ab-imp" accept="image/*,application/pdf,.pdf" multiple class="vhf" tabindex="-1" aria-hidden="true">';
 var L=bOrder();
 if(!L.length)return h+'<p class="mute">Noch keine Belege erfasst.</p>';
 var opts=ab.rows.map(function(r,i){return [r.id,'Pos. '+(i+1)+(r.art?' · '+r.art:'')+(r.betrag!==''?' · '+String(r.betrag).replace('.',',')+' '+curOf(r):'')];});
 h+='<div class="bgrid">'+L.map(function(b,k){var c=bCaption(b);
  return '<div class="bcard" data-bid="'+b.id+'"><div class="bth">'+(b.type==='img'&&b.thumb?'<img src="'+b.thumb+'" alt="Beleg '+(k+1)+'">':'PDF')+'</div><div class="bmeta"><b>Anlage '+(k+1)+'</b>'
   +'<select data-bpos="'+b.id+'" aria-label="Position für Anlage '+(k+1)+'"><option value="">– keiner Position zugeordnet –</option>'+opts.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===b.pos?' selected':'')+'>'+esc(o[1])+'</option>';}).join('')+'</select>'
   +'<p class="small">'+esc(b.name)+' · '+(b.type==='pdf'?(b.pages?b.pages+(b.pages===1?' Seite':' Seiten')+' · ':''):'')+kb(b.size||0)+(c.det?'<br>'+esc(c.det):'')+'</p>'
   +'<div><button type="button" class="mini" data-bview="'+esc(b.id)+'">Ansehen</button> <button type="button" class="mini" data-bdel="'+b.id+'">'+(bDelC===b.id?'Wirklich entfernen?':'Entfernen')+'</button></div></div></div>';}).join('')+'</div>';
 return h;
}
function moneyNumber(v){
 var t=String(v==null?'':v).trim().replace(',','.');
 return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)&&Number.isFinite(Number(t))?Number(t):NaN;
}
function abEur(r){var b=moneyNumber(r.betrag),k=moneyNumber(r.kurs);return k>0&&Number.isFinite(b/k)?b/k:null;}
function billError(){
 var bad=[];ab.rows.forEach(function(r,i){if(abEur(r)==null)bad.push(i+1);});
 if(bad.length)return 'Unvollständige Summe. Bitte Betrag und positiven Wechselkurs prüfen für Position '+bad.join(', ')+'.';
 if(String(ab.vorschuss||'').trim()&&!Number.isFinite(moneyNumber(ab.vorschuss)))return 'Bitte den Vorschuss prüfen.';
 return '';
}
function validateBill(){if(!fuelConsistent())throw Error('Tankverknüpfungen prüfen.');var problem=billError();if(problem)throw Error(problem);}
function eurf(v){return v==null?'–':v.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';}
/* ---------- Abrechnung in der gemeinsamen Planung (Ende-zu-Ende verschlüsselt) ---------- */
var AS={on:false,code:'',sid:'',key:null,ver:{},snap:{},dirty:{},sending:{},timer:null,busy:false,state:'',err:''};
var AB_ALPH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function abNewCode(){var a=new Uint8Array(12);crypto.getRandomValues(a);var s='';for(var i=0;i<12;i++){s+=AB_ALPH[a[i]%32];if(i===3||i===7)s+='-';}return s;}
function abNormCode(c){var x=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(x.length!==12)return '';for(var i=0;i<12;i++)if(AB_ALPH.indexOf(x[i])<0)return '';return x.slice(0,4)+'-'+x.slice(4,8)+'-'+x.slice(8);}
function u8b64(u){var s='';for(var i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}
function b64u8(b){var s=atob(b),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}
async function abKeys(code){var te=new TextEncoder(),h=new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode('roadbook-abr|'+code))),sid=Array.prototype.map.call(h,function(b){return ('0'+b.toString(16)).slice(-2);}).join('').slice(0,20);
 var base=await crypto.subtle.importKey('raw',te.encode(code),'PBKDF2',false,['deriveKey']);
 var key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('roadbook-abr|'+sid),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);return{sid:sid,key:key};}
async function abEnc(obj,key){var iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key||AS.key,new TextEncoder().encode(JSON.stringify(obj))));return{v:1,iv:u8b64(iv),ct:u8b64(ct)};}
async function abDec(e,key){if(!e||!e.ct)return null;var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64u8(e.iv)},key||AS.key,b64u8(e.ct));return JSON.parse(new TextDecoder().decode(pt));}
async function abEncBuf(buf,key){var iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key||AS.key,buf)),out=new Uint8Array(12+ct.length);out.set(iv,0);out.set(ct,12);return out;}
var AB_HEAD=['name','iban','jahr','datum','vorschuss','fn','mfb','finance'];
function abStore(){try{
 var data=Object.assign({},ab);
 if(AS&&AS.on){
 var keys=Array.from(new Set(Object.keys(AS.dirty).concat(Object.keys(AS.sending))));
 if(keys.length)data._pending={sid:AS.sid,year:new Date().getFullYear(),keys:keys,ver:AS.ver};
 else delete data._pending;
 }
 localStorage.setItem(akey(),JSON.stringify(data));return localResult('Abrechnung',true);}catch(e){return localResult('Abrechnung',false);}}
function abItems(){var o={},p='abr:'+AS.sid+':';var k={};AB_HEAD.forEach(function(f){if(ab[f]!==undefined)k[f]=ab[f];});o[p+'k']=k;
 ab.rows.forEach(function(r){o[p+'p:'+r.id]=r;});ab.belege.forEach(function(b){var m={};for(var f in b)if(f!=='mem')m[f]=b[f];o[p+'b:'+b.id]=m;});return o;}
function abMark(){if(!AS.on)return;var cur=abItems(),ch=false;
 Object.keys(cur).forEach(function(k){var j=JSON.stringify(cur[k]);if(AS.snap[k]!==j){AS.dirty[k]=1;ch=true;}});
 Object.keys(AS.snap).forEach(function(k){if(!(k in cur)&&AS.snap[k]!==null){AS.dirty[k]=1;ch=true;}});
 ab.belege.forEach(function(b){if(!b.up){ch=true;}});
 if(ch){abStore();abState('busy','Ungespeicherte Änderungen');clearTimeout(AS.timer);AS.timer=setTimeout(abFlush,800);}}
/* Belegdateien: verschlüsselt, in Teilen über die Datenbank-Funktionen */
var FCH=900000;
async function abUpload(b){var o=await bGetLocal(b.id);if(!o||!o.data)return false;
 return uploadAttachment(b.id,await abEncBuf(o.data));}
function abFetchFile(id){return fetchAttachment(true,id)}
async function abFlush(){if(C.offlineSid||!AS.on||!C.konvoi)return;if(AS.busy){clearTimeout(AS.timer);AS.timer=setTimeout(abFlush,500);return;}AS.busy=true;abState('busy','Speichere …');
 try{
  for(var i=0;i<ab.belege.length;i++){var b=ab.belege[i];if(b.up)continue;var ok=await abUpload(b);if(ok){b.up=true;abStore();}}
  var cur=clone(abItems());Object.keys(cur).forEach(function(k){if(AS.snap[k]!==JSON.stringify(cur[k]))AS.dirty[k]=1;});
  var keys=Object.keys(AS.dirty);
  for(var j=0;j<keys.length;j++){var k=keys[j];delete AS.dirty[k];var obj=k in cur?cur[k]:null;
   if(obj===null&&!AS.ver[k]){delete AS.snap[k];continue;}
   if(obj&&/:b:/.test(k)&&!obj.up){AS.dirty[k]=1;continue;}
   AS.sending[k]=1;try{AS.ver[k]=await dbSave(k,obj?await abEnc(obj):null,AS.ver[k]||0);AS.snap[k]=obj?JSON.stringify(obj):null;
    if(!obj&&/:b:/.test(k)){C.client.rpc('mappe_datei_loeschen',dbArgs({p_id:k.split(':b:')[1]})).then(function(){},function(){});}
   }catch(e){var msg=(e&&(e.message||e.details))||String(e);
    if(/konflikt/i.test(msg)){await resolveEdit(k,true);}
    else if(/mappe_unbekannt|zugang_widerrufen/i.test(msg)){if(/zugang_widerrufen/i.test(msg))C.revoked=true;mappeGone();return;}
    else{AS.dirty[k]=1;abState('off','Offline – wird nachgeholt');clearTimeout(AS.timer);AS.timer=setTimeout(abFlush,6000);return;}}
   finally{delete AS.sending[k];}
  }
  if(Object.keys(AS.dirty).length){abState('busy','Abgleich ausstehend');clearTimeout(AS.timer);AS.timer=setTimeout(abFlush,3000);return;}abStore();AS.err='';abState('ok','Gespeichert '+tfmt.format(new Date()));
 }catch(e){var m2=(e&&e.message)||String(e);if(/mappe_unbekannt|zugang_widerrufen/i.test(m2)){if(/zugang_widerrufen/i.test(m2))C.revoked=true;mappeGone();return;}abState('off','Speichern fehlgeschlagen: '+m2);clearTimeout(AS.timer);AS.timer=setTimeout(abFlush,10000);}
 finally{AS.busy=false;}}
function abState(kind,txt){if(kind==='ok'&&Object.keys(AS.dirty).length){kind='busy';txt='Abgleich ausstehend';}AS.state=txt;var el=$('abshstate');if(el)el.innerHTML='<span class="dot '+(kind==='ok'?'on':kind==='busy'?'busy':'off')+'"></span>'+esc(txt);}
var abLastInput=0,abPending=false;
function drawAbrKeep(){var a=document.activeElement,typing=a&&$('abr').contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&!(a.closest&&a.closest('#abshare'));
 if(typing&&Date.now()-abLastInput<2500){abPending=true;clearTimeout(AS.redraw);AS.redraw=setTimeout(drawAbrKeep,2600);return;}abPending=false;clearTimeout(AS.redraw);keepFocus(drawAbr);}
function abApply(k,obj,initial=false){var p='abr:'+AS.sid+':',rest=k.slice(p.length);
 if(rest==='k'){if(obj)AB_HEAD.forEach(function(f){if(f in obj)ab[f]=obj[f];});}
 else if(rest.indexOf('p:')===0){var id=rest.slice(2),i=ab.rows.findIndex(function(r){return r.id===id;});if(!obj){if(i>=0)ab.rows.splice(i,1);}else if(i>=0)ab.rows[i]=obj;else ab.rows.push(obj);ab.rows.sort(function(a,b){return (a.t||0)-(b.t||0);});}
 else if(rest.indexOf('b:')===0){var bid=rest.slice(2),j=ab.belege.findIndex(function(b){return b.id===bid;});if(!obj){if(j>=0){ab.belege.splice(j,1);bDel(bid);}}else if(j>=0){obj.mem=ab.belege[j].mem;ab.belege[j]=obj;}else ab.belege.push(obj);}
 AS.snap[k]=obj?JSON.stringify(obj):null;abStore();if(!initial&&typeof pulseEvent==='function')pulseEvent(k,true,'',obj?'aktualisiert':'gelöscht');if(rest.indexOf('b:')===0)deviceQueue();}
async function abReloadKey(k){var rows;try{rows=await dbRows(k);}catch(e){return;}var row=rows[0];
 var obj=null;if(row&&row.inhalt){try{obj=await abDec(row.inhalt);}catch(e){deviceReadErrors.add(k);abState('off','Entschlüsselung fehlgeschlagen');return;}}if(AS.dirty[k]||AS.sending[k])return;if(row)AS.ver[k]=row.version;else delete AS.ver[k];deviceReadErrors.delete(k);abApply(k,obj);abState('ok','Aktualisiert '+tfmt.format(new Date()));drawAbrKeep();}
/* beim Öffnen der gemeinsamen Planung: rows = entschlüsselte abr-Zeilen */
async function abMappe(rows,fresh){
 AS={on:true,code:C.code,sid:C.konvoi.id,key:C.key,ver:{},snap:{},dirty:{},sending:{},timer:null,busy:false,state:'',err:''};
 if(!C.owner)abLoad();delete ab.share;
 if(fresh){ab.rows.forEach(function(r,i){if(!r.t)r.t=Date.now()+i;});ab.belege.forEach(function(b){b.up=false;});abStore();drawAbr();abMark();return;}
 var p='abr:'+AS.sid+':',remote={};rows.forEach(function(x){if(x.bereich.indexOf(p)===0){remote[x.bereich]=x;AS.ver[x.bereich]=x.version;}});
 var cur=abItems(),pending=ab._pending;delete ab._pending;
 if(pending&&pending.sid===AS.sid&&pending.year===new Date().getFullYear()){
 pending.keys.forEach(function(k){if(k.indexOf(p)!==0)return;
 AS.ver[k]=pending.ver[k]||0;AS.dirty[k]=1;delete remote[k];});
 if(Object.keys(AS.dirty).length)AS.timer=setTimeout(abFlush,1200);
 }
 Object.keys(remote).forEach(function(k){var x=remote[k];if(!x.inhalt){if(k in cur)abApply(k,null,true);else AS.snap[k]=null;}else if(JSON.stringify(cur[k])!==JSON.stringify(x.inhalt))abApply(k,x.inhalt,true);else AS.snap[k]=JSON.stringify(x.inhalt);});
 /* lokal vorhandene, aber nie gespeicherte Einträge bleiben und werden hochgeladen; vom Server gelöschte (nicht mehr vorhandene) Belege ohne Versionsstand ebenso */
 abStore();drawAbr();if(!C.offlineSid)abMark();}
function abLeave(quiet){clearTimeout(AS.timer);AS={on:false,code:'',sid:'',key:null,ver:{},snap:{},dirty:{},sending:{},timer:null,busy:false,state:'',err:''};delete ab.share;
 ab.belege.forEach(function(b){delete b.up;});abStore();if(!quiet)drawAbr();}
/* vor dem Beenden: Belegdateien, die andere hochgeladen haben, lokal sichern */
async function abKeepFiles(){if(!AS.on)return;for(var i=0;i<ab.belege.length;i++){var b=ab.belege[i],o=await bGetLocal(b.id);if(!o||!o.data){try{await abFetchFile(b.id);}catch(e){}}}}
/* Gast verlässt: Kopie der gemeinsamen Abrechnung entfernen, eigene wieder laden */
function abLocalAgain(sid){clearTimeout(AS.timer);(ab.belege||[]).forEach(function(b){bDel(b.id);});try{localStorage.removeItem(AKEY+'-gast-'+sid);}catch(e){}
 AS={on:false,code:'',sid:'',key:null,ver:{},snap:{},dirty:{},sending:{},timer:null,busy:false,state:'',err:''};abLoad();drawAbr();}
function abShareHtml(){if(!C.konvoi)return C.on?'<p class="small mute" style="margin:0 0 12px">Mit „Einladen“ oben kannst du andere an der Planung und dieser Abrechnung mitarbeiten lassen, z. B. beim Fotografieren von Belegen.</p>':'';
 return '<div class="abshare" id="abshare"><div class="stl"><b>Gemeinsam bearbeitet</b><span class="sync" id="abshstate"><span class="dot on"></span>'+esc(AS.state||'Verbunden')+'</span></div>'
  +'<p class="small">Diese Abrechnung gehört zur gemeinsamen Planung'+(C.owner?', zu der du eingeladen hast':'')+'. Alle Eingeladenen sehen und bearbeiten sie gleichzeitig, auch die Belege. Die Daten sind verschlüsselt, ohne den Einladungslink kann sie niemand lesen.</p></div>';}

/* Mitfahrerbeiträge aus der Planung als Einnahme */
function mfbPaid(){var out=[];abBList().forEach(function(e){if(e.paid)out.push({n:e.n,f:(e.s||'').split('|')[1]||'',b:bAmt(e),d:e.d||'',z:bZName(e.z),note:e.note||''});});return out;}
function mfbScope(){return abScopeTxt();}
function mfbRow(){if(ab.mfb===false)return null;var L=mfbPaid();if(!L.length)return null;var sum=L.reduce(function(a,x){return a+x.b;},0),last=L.map(function(x){return x.d;}).filter(Boolean).sort().pop()||'';
 return{id:'_mfb',auto:true,datum:last,art:'Einnahme Mitfahrerbeiträge',bez:mfbScope(),beleg:'',betrag:String(-sum),cur:'EUR',kurs:'1',info:L.length+(L.length===1?' Person':' Personen')+', Liste siehe Anlage',list:L};}
function abAll(){var m=mfbRow(),rows=ab.rows.filter(r=>!paidDirect(r));return m?rows.concat([m]):rows;}
function billSheets(extra=0){return Math.max(1,Math.ceil((abAll().length+extra)/ABR_MAX))}
function abTotals(){var s=0;abAll().forEach(function(r){var e=abEur(r);if(e!=null)s+=e;});var v=parseFloat(String(ab.vorschuss||'').replace(',','.'));v=isNaN(v)?0:v;return{sum:s,vor:v,aus:s-v};}
var abGrpOpen=null;
function abMeta(r){return [dde(r.datum),r.bez].filter(Boolean).join(' · ')||'Datum offen';}
function abPersSum(){return [ab.name||'Name fehlt',(ab.fn||[]).join(', '),ab.iban?'IBAN ✓':'IBAN fehlt'].filter(Boolean).join(' · ');}
function drawAbr(){
 var host=$('abr');if(!host)return;
 var fn=[].concat.apply([],ABR_ROWS).map(function(x){return x.trim();});
 var kz=[];fzRows().forEach(function(x){if(x.o.kz&&kz.indexOf(x.o.kz)<0)kz.push(x.o.kz);});
 var pOpen=abGrpOpen!=null?abGrpOpen:false;
 var h=abShareHtml()+abScopeHtml()+'<div class="abtop" id="ab-top"></div><div class="abCapture"><button type="button" data-bpick="ab-cam">Beleg fotografieren</button><button type="button" class="primary" data-bulk>Belege importieren</button></div><details class="abgrp" id="ab-pers"'+(pOpen?' open':'')+'><summary><b>Persönliche Angaben</b><span class="clsum" id="ab-perssum">'+esc(abPersSum())+'</span></summary><div class="g"><div><label for="ab-name">Name</label><input id="ab-name" data-af="name" value="'+esc(ab.name||'')+'" autocomplete="name"></div><div><label for="ab-jahr">WPK (Jahr)</label><input id="ab-jahr" type="number" min="2000" max="2100" data-af="jahr" value="'+esc(ab.jahr||'')+'" placeholder="'+new Date().getFullYear()+'"></div><div><label for="ab-datum">Datum der Abrechnung</label><input id="ab-datum" type="date" data-af="datum" value="'+esc(ab.datum||'')+'"></div></div>';
 h+='<details class="fnd"><summary><b>Funktion / Team</b><span>'+esc(ab.fn.length?ab.fn.join(', '):'noch nichts gewählt')+'</span></summary><div class="fnl chips">'+fn.map(function(f,i){return '<label><input type="checkbox" id="ab-fn-'+i+'" data-fn="'+esc(f)+'"'+(ab.fn.indexOf(f)>=0?' checked':'')+'>'+esc(f)+'</label>';}).join('')+'</div></details>';
 h+='<div class="g" style="margin-top:10px"><div><label for="ab-iban">Zahlung an (IBAN)</label><input id="ab-iban" data-af="iban" value="'+esc(ab.iban||'')+'" autocomplete="off" placeholder="DE.."></div><div><label for="ab-vor">Gegenrechnung Vorschuss (EUR)</label><input id="ab-vor" type="number" step="0.01" min="0" inputmode="decimal" data-af="vorschuss" value="'+esc(ab.vorschuss||'')+'"></div></div></details>';
 var MF=mfbPaid(),mfs=MF.reduce(function(a,x){return a+x.b;},0);
 h+='<div class="abpos abmfb"><div class="abph"><span class="stdot mdot">'+i2('coins')+'</span><span class="stt"><span class="stk">Einnahme</span><b class="stn">Mitfahrerbeiträge</b></span><span class="eur">'+(MF.length&&ab.mfb!==false?eurf(-mfs):'')+'</span></div>'
  +(MF.length?'<p class="small" style="margin:4px 0 8px">Aus der Planung'+(mfbScope()?' ('+esc(mfbScope())+')':'')+': '+MF.length+' von '+abBList().length+' Mitfahrern haben bezahlt, zusammen '+eurTxt(mfs)+'. Wird als negative Position eingetragen und mindert den Auszahlungsbetrag. Die Namensliste kommt als Anlage ins PDF.</p>'
   +'<label style="display:inline-flex;gap:6px;align-items:center;font-weight:400"><input type="checkbox" id="ab-mfb"'+(ab.mfb!==false?' checked':'')+'> in die Abrechnung übernehmen</label>'
   :'<p class="small" style="margin:4px 0 0">'+(regionOf()?'In der Planung sind für '+esc(mfbScope())+' noch keine bezahlten Mitfahrerbeiträge erfasst.':'In der Planung ist noch keine Region gewählt. Bezahlte Mitfahrerbeiträge erscheinen hier automatisch als Einnahme.')+'</p>')+'</div>';
 h+='<h3 class="abh">Projektbezogene Reisen'+(ab.rows.length?' <span class="small" style="display:inline;font-weight:400">· '+ab.rows.length+(ab.rows.length===1?' Position':' Positionen')+'</span>':'')+'</h3>';
 h+=financeButton()+pulseHint('Kurs und Erstattung','Kurs als Einheiten der Belegwährung je Euro eintragen. Direktzahlungen über DKV, Tankpool oder Organisationskarte zählen nur zu den Kosten.')+receiptBar();h+=ab.rows.length?ab.rows.map(function(r,ri){var b='ab-'+r.id+'-',cur=curOf(r);
  return '<div class="abpos'+clPre('a'+r.id)+'" data-arow="'+r.id+'"><div class="abph clhd"><span class="stdot adot">'+i2('receipt')+'</span><span class="stt"><span class="stk">Position '+(ri+1)+(function(){var n=ab.belege.filter(function(x){return x.pos===r.id;}).length;return ' · Nr. '+esc(r.beleg||'–')+(n?' · '+n+(n===1?' Beleg':' Belege'):' · Beleg fehlt');})()+'</span><b class="stn'+(r.art?'':' open')+'" data-an>'+esc(r.art||'Art offen')+'</b><span class="stm" data-am>'+esc(abMeta(r))+'</span></span><span class="eur" data-eur>'+(abEur(r)?eurf(abEur(r)):'')+'</span></div>'
   +'<div class="abg1"><div><label for="'+b+'datum">Datum</label><input type="date" id="'+b+'datum" data-rf="datum" value="'+esc(r.datum||'')+'"></div>'
   +'<div><label for="'+b+'art">Art der Ausgabe</label><input id="'+b+'art" data-rf="art" list="abrart" value="'+esc(r.art||'')+'"></div>'
   +'<div><label for="'+b+'bez">Bezeichnung / Kfz-Kennzeichen</label><input id="'+b+'bez" data-rf="bez" list="abrkz" value="'+esc(r.bez||'')+'"></div>'
   +'<div><label for="'+b+'beleg">Beleg Nr.</label><input type="number" min="0" id="'+b+'beleg" data-rf="beleg" value="'+esc(r.beleg!=null?r.beleg:'')+'"></div>'+abTourSel(r,b)+'</div>'
   +'<div class="abg2"><div><label for="'+b+'betrag">Betrag</label><input type="number" step="0.01" inputmode="decimal" id="'+b+'betrag" data-rf="betrag" value="'+esc(r.betrag||'')+'"></div>'
   +'<div><label for="'+b+'cur">Währung</label><select id="'+b+'cur" data-rf="cur">'+ABR_CUR.map(function(c){return '<option value="'+c[0]+'"'+(cur===c[0]?' selected':'')+'>'+c[0]+' – '+esc(c[2])+'</option>';}).join('')+'</select></div>'
   +'<div><label for="'+b+'kurs">Umrechnung (je 1 €)</label><input type="number" step="any" min="0" inputmode="decimal" id="'+b+'kurs" data-rf="kurs" value="'+esc(r.kurs!=null?r.kurs:'')+'" placeholder="z. B. 5,09"><small data-rate-note>'+esc(r.rateSource||'')+'</small></div></div>'
   +'<div><label for="'+b+'info">Info / Begründung / Zusatz</label><textarea id="'+b+'info" data-rf="info" rows="2" placeholder="z. B. für welches Team, Anlass, Besonderheiten">'+esc(r.info||'')+'</textarea></div>'
   +costFields(r)+'<div class="stact"><button type="button" class="mini" data-bfor="'+r.id+'">'+i2('clip')+'Beleg anhängen</button><span class="sp"></span><button type="button" class="mini danger" data-adel="'+r.id+'">'+i2('trash')+'Löschen</button></div></div>';}).join('')
  :emptyBox('receipt','Noch keine Ausgabe','Trag Hotel, Diesel, Maut und Co. ein und häng den Beleg an.','','');
 h+='<button type="button" class="stadd" id="ab-add"><span class="stins">+</span>Position hinzufügen</button><p class="small">'+billSheets()+(billSheets()===1?' Abrechnungsblatt':' Abrechnungsblätter')+' · je 24 Positionen. Fortsetzung automatisch.</p>';
 h+='<details class="hint"><summary>Hinweis zur Umrechnung</summary><p class="small">Umrechnung = Betrag in der Fremdwährung je 1 Euro (z. B. RON 5,09). Bei Euro ist es 1, beim bulgarischen Lew der feste Kurs 1,95583. Einnahmen werden als negativer Betrag eingetragen. Die Mitfahrerbeiträge kommen automatisch aus der Planung (siehe oben).</p></details>';
 h+=abSplitHtml();
 h+=drawBelege();
 h+='<div class="abend"><h3 class="abh" style="margin-top:0">Summe und Export</h3><div class="sum" id="ab-sum"></div>';
 h+='<datalist id="abrart">'+ABR_ART.map(function(a){return '<option value="'+esc(a)+'">';}).join('')+'</datalist><datalist id="abrkz">'+kz.map(function(k){return '<option value="'+esc(k)+'">';}).join('')+'</datalist>';
 h+='<div class="acttiles"><button type="button" class="acttile pri" id="ab-tobr">'+i2('pdf')+'<b>Als PDF</b><span>Im Abschlussbericht als Anlage, mit Vorschau</span></button><button type="button" class="acttile" id="ab-xlsx">'+i2('table')+'<b>Als Excel</b><span>Im Format der Vorlage</span></button><button type="button" class="acttile" data-open="kosten">'+i2('chart')+'<b>Kostenübersicht</b><span>Für die Geschäftsführung</span></button></div><button type="button" class="wbtn'+(abConfirm?' danger':'')+'" id="ab-clear">'+i2('reset')+(abConfirm?'Wirklich alles leeren?':'Neue Abrechnung beginnen (alles leeren)')+'</button><p class="small mute" style="margin:6px 0 0">Beim Start nach erkanntem Jahreswechsel wird die Abrechnung nach einem Archivierungsversuch bereinigt. Belege vorher separat sichern.</p><p id="ab-msg" class="small" aria-live="polite"></p></div>';
 host.innerHTML=h;cardLabels(host);riPositions(host);lockCosts(host);abSum();var pd=$('ab-pers');if(pd)pd.addEventListener('toggle',function(){abGrpOpen=pd.open;});
}
function abSum(){var t=abTotals(),el=$('ab-sum'),tp=$('ab-top');if(tp)tp.innerHTML='<div><b>'+eurf(t.aus)+'</b><span>'+(t.aus<0?'Rückzahlung':'Auszahlung')+'</span></div><div><b>'+ab.rows.length+'</b><span>'+(ab.rows.length===1?'Position':'Positionen')+'</span></div><div><b>'+ab.belege.length+'</b><span>'+(ab.belege.length===1?'Beleg':'Belege')+'</span></div><button type="button" class="mini" id="ab-goexp">Zum Export</button>';if(el)el.innerHTML='<div><b>'+eurf(t.sum)+'</b><span>Summe in EUR</span></div><div><b>'+eurf(t.vor)+'</b><span>Vorschuss</span></div><div><b class="'+(t.aus<0?'neg':'')+'">'+eurf(t.aus)+'</b><span>'+(t.aus<0?'Rückzahlung an die WPK':'Auszahlungsbetrag')+'</span></div>';var note=$('billWarning');if(el&&!note){note=document.createElement('p');note.className='err';note.id='billWarning';note.setAttribute('role','alert');el.before(note);}if(note){note.textContent=billError();note.hidden=!note.textContent;}}
$('abr').addEventListener('input',function(e){var t=e.target;
 if(t.id==='ab-mfb'){ab.mfb=t.checked;abSave();drawAbr();return;}
 if(t.dataset.af){ab[t.dataset.af]=t.value;abSave();abSum();var ps=$('ab-perssum');if(ps)ps.textContent=abPersSum();return;}
 if(t.dataset.fn!=null){var f=t.dataset.fn,i=ab.fn.indexOf(f);if(t.checked&&i<0)ab.fn.push(f);if(!t.checked&&i>=0)ab.fn.splice(i,1);abSave();var ps2=$('ab-perssum');if(ps2)ps2.textContent=abPersSum();var fs=t.closest('.fnd');if(fs)fs.querySelector('summary span').textContent=ab.fn.join(', ')||'noch nichts gewählt';return;}
 var tr=t.closest('[data-arow]');if(!tr||!t.dataset.rf)return;var r=ab.rows.find(function(x){return x.id===tr.dataset.arow;});if(!r)return;
 r[t.dataset.rf]=t.value;
 if(t.dataset.rf==='cur'){var c=ABR_CUR.find(function(x){return x[0]===t.value;});r.kurs=c&&c[1]!==''?c[1]:'';var ki=tr.querySelector('[data-rf="kurs"]');if(ki)ki.value=r.kurs;}
 tr.querySelector('[data-eur]').textContent=eurf(abEur(r));var an=tr.querySelector('[data-an]'),am=tr.querySelector('[data-am]');if(an){an.textContent=r.art||'Art offen';an.classList.toggle('open',!r.art);}if(am)am.textContent=abMeta(r);abSave();abSum();});
$('abr').addEventListener('change',function(e){var t=e.target;
 if(t.type==='file'){var fl=Array.prototype.slice.call(t.files||[]),p=t.id==='ab-cam'?'':bTarget;bTarget='';t.value='';if(fl.length)bAddFiles(fl,p);return;}
 if(t.dataset.bpos){var b=ab.belege.find(function(x){return x.id===t.dataset.bpos;});if(b){b.pos=t.value;abSave();drawAbr();}return;}
 if(e.target.tagName==='SELECT'||e.target.type==='checkbox'){var ev=new Event('input',{bubbles:true});e.target.dispatchEvent(ev);}});
$('abr').addEventListener('input',function(){abLastInput=Date.now();},true);
$('abr').addEventListener('focusout',function(){setTimeout(function(){if(abPending)drawAbrKeep();},0);});
$('abr').addEventListener('click',async function(e){var t=e.target,bt0=t.closest&&t.closest('button');if(bt0)t=bt0;
 if(t.closest&&t.closest('#abshare'))return;
 if(t.id==='ab-add'){var last=ab.rows[ab.rows.length-1],nb=ab.rows.reduce(function(m,x){var n=parseInt(x.beleg,10);return isNaN(n)?m:Math.max(m,n);},0);
  var r={id:rid(),t:Date.now(),datum:entryDate(),art:'',bez:'',beleg:ab.rows.length?nb+1:1,betrag:'',cur:last?curOf(last):'EUR',kurs:last?last.kurs:1,info:'',tour:bTourSel()?S.tour:''};ab.rows.push(r);abSave();drawAbr();var f=$('ab-'+r.id+'-art');if(f){f.focus();if(curOf(r)!=='EUR'&&last?.datum!==r.datum)$('ab-'+r.id+'-cur').dispatchEvent(new Event('input',{bubbles:true}))}return;}
 if(t.dataset.bview){try{await showSavedReceipt(t.dataset.bview)}catch{toast('Vorschau nicht verfügbar. Bitte Offline-Check verwenden.')}return;}
 if(t.dataset.bpick){bTarget='';var fi=$(t.dataset.bpick);if(fi)fi.click();return;}
 if(t.dataset.bfor){bTarget=t.dataset.bfor;var fi2=$('ab-imp');if(fi2)fi2.click();return;}
 if(t.dataset.bdel){var bid=t.dataset.bdel;if(bDelC!==bid){bDelC=bid;drawAbr();setTimeout(function(){if(bDelC===bid){bDelC='';drawAbr();}},4000);return;}bDelC='';ab.belege=ab.belege.filter(function(x){return x.id!==bid;});abSave();await bDel(bid);drawAbr();$('ab-msg').textContent='Beleg entfernt.';return;}
 if(t.dataset.adel){ab.rows=ab.rows.filter(function(r){return r.id!==t.dataset.adel;});ab.belege.forEach(function(b){if(b.pos===t.dataset.adel)b.pos='';});abSave();drawAbr();drawTank();return;}
 if(t.id==='ab-clear'){if(!abConfirm){abConfirm=true;drawAbr();setTimeout(function(){if(abConfirm){abConfirm=false;drawAbr();}},5000);return;}abConfirm=false;abLeave(true);ab={rows:[],fn:[],belege:[]};abSave();$('rbImport')?.stopImport?.();await bClear();drawAbr();$('ab-msg').textContent='Abrechnung geleert.';return;}
 if(t.id==='ab-pdf'){t.disabled=true;try{var bytes=await abPdf(),fnp='Abrechnung_WPK_'+(ab.jahr||new Date().getFullYear())+(ab.name?'_'+ab.name.trim().replace(/[^\wäöüÄÖÜß-]+/g,'_'):'')+'.pdf';$('ab-msg').innerHTML=await saveBlob(new Blob([bytes],{type:'application/pdf'}),fnp);}catch(err){$('ab-msg').innerHTML='<span class="err">PDF konnte nicht erstellt werden: '+esc(err.message||err)+'</span>';}t.disabled=false;return;}
 if(t.id==='ab-xlsx'){t.disabled=true;try{var blob=await abXlsx(),fn='Abrechnung_WPK_'+(ab.jahr||new Date().getFullYear())+(ab.name?'_'+ab.name.trim().replace(/[^\wäöüÄÖÜß-]+/g,'_'):'')+'.xlsx';$('ab-msg').innerHTML=await saveBlob(blob,fn);}catch(err){$('ab-msg').innerHTML='<span class="err">Excel-Datei konnte nicht erstellt werden: '+esc(err.message||err)+'</span>';}t.disabled=false;}
});
function xlSerial(d){var m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return null;return (Date.UTC(+m[1],+m[2]-1,+m[3])-Date.UTC(1899,11,30))/86400000;}
function pnum(v){var n=parseFloat(String(v==null?'':v).replace(',','.'));return isNaN(n)?null:n;}
async function abXlsx(checked){if(checked!==true)await receiptCheck('Excel');validateBill();
 try{await needLib('zip');}catch(e){}if(typeof JSZip==='undefined')throw new Error('Die Excel-Bibliothek wurde nicht geladen. Internetverbindung prüfen und die Seite neu laden.');
 if(!ABRTPL)ABRTPL=await needLib('abrtpl');var zip=await JSZip.loadAsync(ABRTPL,{base64:true}),path='xl/worksheets/sheet1.xml',xml=await zip.file(path).async('string');

 const all=abAll(),pages=Math.max(1,Math.ceil(all.length/ABR_MAX));
 let carry=0;
 if(pages>1){
  const read=p=>zip.file(p).async('string');
  let workbook=await read('xl/workbook.xml'),rels=await read('xl/_rels/workbook.xml.rels'),types=await read('[Content_Types].xml'),props=await read('docProps/app.xml');
  const drawing=await read('xl/drawings/drawing1.xml'),dr=await read('xl/drawings/_rels/drawing1.xml.rels'),sr=await read('xl/worksheets/_rels/sheet1.xml.rels');
  const names=['Tabelle1'];
  for(let j=2;j<=pages;j++){
   const id='rId'+(j+2),name='Tabelle'+j;names.push(name);
   workbook=workbook.replace('</sheets>','<sheet name="'+name+'" sheetId="'+(j+1)+'" r:id="'+id+'"/></sheets>').replace('</definedNames>',()=>'<definedName name="_xlnm.Print_Area" localSheetId="'+(j-1)+'">'+name+'!$A$1:$J$48</definedName></definedNames>');
   rels=rels.replace('</Relationships>','<Relationship Id="'+id+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+j+'.xml"/></Relationships>');
   types=types.replace('</Types>','<Override PartName="/xl/worksheets/sheet'+j+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/drawings/drawing'+j+'.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/></Types>');
   zip.file('xl/drawings/drawing'+j+'.xml',drawing);
   zip.file('xl/drawings/_rels/drawing'+j+'.xml.rels',dr);
   zip.file('xl/worksheets/_rels/sheet'+j+'.xml.rels',sr.replace('drawing1.xml','drawing'+j+'.xml'));
  }
  props=props.replaceAll('<vt:i4>1</vt:i4>','<vt:i4>'+pages+'</vt:i4>').replace(/<TitlesOfParts>.*?<\/TitlesOfParts>/s,'<TitlesOfParts><vt:vector size="'+2*pages+'" baseType="lpstr">'+names.concat(names.map(n=>n+'!Druckbereich')).map(n=>'<vt:lpstr>'+n+'</vt:lpstr>').join('')+'</vt:vector></TitlesOfParts>');
  zip.file('xl/workbook.xml',workbook);zip.file('xl/_rels/workbook.xml.rels',rels);zip.file('[Content_Types].xml',types);zip.file('docProps/app.xml',props);
 }
 for(let sheet=1;sheet<=pages;sheet++){
 const AR=all.slice((sheet-1)*ABR_MAX,sheet*ABR_MAX);
var doc=new DOMParser().parseFromString(xml,'application/xml'),NS=doc.documentElement.namespaceURI,XNS='http://www.w3.org/XML/1998/namespace',map={};
 var cs=doc.getElementsByTagNameNS(NS,'c');for(var i=0;i<cs.length;i++)map[cs[i].getAttribute('r')]=cs[i];
 function el(n){return doc.createElementNS(NS,n);}
 function clr(ref){var c=map[ref];if(!c)throw new Error('Zelle '+ref+' fehlt in der Vorlage');while(c.firstChild)c.removeChild(c.firstChild);c.removeAttribute('t');return c;}
 function num(ref,n){var c=clr(ref);if(n==null)return;var v=el('v');v.textContent=String(n);c.appendChild(v);}
 function str(ref,s){var c=clr(ref);if(s==null||s==='')return;c.setAttribute('t','inlineStr');var is=el('is'),t=el('t');t.setAttributeNS(XNS,'xml:space','preserve');t.textContent=String(s);is.appendChild(t);c.appendChild(is);}
 function rich(ref,runs){var c=clr(ref);c.setAttribute('t','inlineStr');var is=el('is');runs.forEach(function(r){var R=el('r'),pr=el('rPr'),sz=el('sz'),fo=el('rFont');sz.setAttribute('val','12');fo.setAttribute('val',r.w?'Wingdings':'Arial');pr.appendChild(sz);pr.appendChild(fo);if(r.w){var ch=el('charset');ch.setAttribute('val','2');pr.appendChild(ch);}else{var fa=el('family');fa.setAttribute('val','2');pr.appendChild(fa);}if(r.b)pr.insertBefore(el('b'),sz);R.appendChild(pr);var t=el('t');t.setAttributeNS(XNS,'xml:space','preserve');t.textContent=r.t;R.appendChild(t);is.appendChild(R);});c.appendChild(is);}
 function fml(ref,f,val){var c=clr(ref),F=el('f');F.textContent=f;c.appendChild(F);if(val!=null){var v=el('v');v.textContent=String(val);c.appendChild(v);}}
 str('C7',ab.name||'');num('C9',pnum(ab.jahr)||new Date().getFullYear());
 ABR_ROWS.forEach(function(row,ri){var runs=[];row.forEach(function(lab){var on=ab.fn.indexOf(lab.trim())>=0;runs.push(on?{t:'x'}:{t:'¨',w:true});runs.push({t:lab,b:on});});rich('E'+(9+ri),runs);});
 var tot=0;
 for(var k=0;k<ABR_MAX;k++){var rr=16+k,r=AR[k]||{};
  num('A'+rr,xlSerial(r.datum));str('B'+rr,r.art||'');str('C'+rr,r.bez||'');num('D'+rr,pnum(r.beleg));num('E'+rr,pnum(r.betrag));str('F'+rr,r.betrag!==''&&r.betrag!=null?curOf(r):'');num('G'+rr,r.betrag!==''&&r.betrag!=null?pnum(r.kurs):null);
  var e=AR[k]?abEur(r):null;if(e!=null)tot+=e;fml('H'+rr,'IF(OR(E'+rr+'="",G'+rr+'=""),"",E'+rr+'/G'+rr+')',e);if(e==null){var hc=map['H'+rr],vv=hc.getElementsByTagNameNS(NS,'v')[0];if(vv)hc.removeChild(vv);}
  str('I'+rr,(abMulti()&&AR[k]&&!r.auto?'Tour: '+rTourTxt(r)+(r.info?' · ':''):'')+(r.info||''));}

 carry+=tot;
 fml('H40','SUM(H16:H39)'+(sheet>1?"+'Tabelle"+(sheet-1)+"'!H40":''),carry);
 if(pages>1){
  str('A40','Blatt '+sheet+'/'+pages);
  str('C40',sheet===pages?'Gesamt':'Übertrag');
  if(sheet>1){doc.documentElement.removeAttribute('xr:uid');for(const view of doc.getElementsByTagNameNS(NS,'sheetView'))view.removeAttribute('tabSelected')}
 }
 if(sheet===pages){
  var vor=pnum(ab.vorschuss);num('H41',vor);fml('H42','H40-H41',carry-(vor||0));
  str('C44',ab.iban||'');num('B46',xlSerial(ab.datum));
 }else{
  for(const key of Object.keys(map))if(+key.slice(1)>=41)clr(key);
  str('C41','Fortsetzung auf Blatt '+(sheet+1));
 }
 var out='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+new XMLSerializer().serializeToString(doc).replace(/^<\?xml[^>]*\?>\s*/,'');
 zip.file('xl/worksheets/sheet'+sheet+'.xml',out);
 }
 return await zip.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',compression:'DEFLATE'});
}
async function abPdf(checked){if(checked!==true)await receiptCheck('PDF');validateBill();
 try{await needLib('pdf');}catch(e){}var P0=window.PDFLib;if(!P0)throw new Error('Die PDF-Bibliothek konnte nicht geladen werden. Bitte Internetverbindung prüfen.');
 var doc=await P0.PDFDocument.create(),F=await doc.embedFont(P0.StandardFonts.Helvetica),B=await doc.embedFont(P0.StandardFonts.HelveticaBold);
 var W=841.89,H=595.28,MG=28,CW=W-2*MG,page=doc.addPage([W,H]),ink=P0.rgb(0,0,0),mute=P0.rgb(0.35,0.35,0.35),grey=P0.rgb(0.75,0.75,0.75),light=P0.rgb(0.93,0.93,0.93),yel=P0.rgb(1,1,0),red=P0.rgb(0.8,0,0),line=P0.rgb(0.55,0.55,0.55),white=P0.rgb(1,1,1);
 doc.setTitle(wa('Abrechnung WPK '+(ab.jahr||'')+' '+(ab.name||'')));
 function tx(t,x,y,sz,b,col,al,w){t=wa(t);if(!t)return;var f=b?B:F,tw=f.widthOfTextAtSize(t,sz);if(w){while(tw>w-3&&t.length>1){t=t.slice(0,-1);tw=f.widthOfTextAtSize(t+'…',sz);}if(f.widthOfTextAtSize(wa(arguments[0]),sz)>w-3)t+='…';tw=f.widthOfTextAtSize(t,sz);}
  var xx=al==='r'?x-tw:al==='c'?x-tw/2:x;page.drawText(t,{x:xx,y:y,size:sz,font:f,color:col||ink});}
 function box(x,y,w,h,fill,bw){page.drawRectangle({x:x,y:y,width:w,height:h,color:fill||undefined,borderColor:line,borderWidth:bw==null?0.6:bw});}
 function fmt(v,d){return v==null?'':v.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});}
 function dd(d){var m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+'.'+m[2]+'.'+m[1]:'';}

 const allRows=abAll(),sheetCount=Math.max(1,Math.ceil(allRows.length/ABR_MAX));
 let running=0;
 for(let sheet=1;sheet<=sheetCount;sheet++){
 if(sheet>1)page=doc.addPage([W,H]);
 var top=H-MG;
 box(MG,MG,CW,H-2*MG,null,1);
 if(sheetCount>1)tx('Blatt '+sheet+' / '+sheetCount,MG+380,top-32,11,true);
 tx('Auslagenerstattung / Abrechnung',MG+60,top-32,15,true);
 if(LOGO){try{var lg=await doc.embedPng(LOGO),lh=42,lw=lh*lg.width/lg.height;page.drawImage(lg,{x:MG+CW-lw-50,y:top-lh-6,width:lw,height:lh});}catch(e){}}
 var bandT=top-50,bandH=78;page.drawRectangle({x:MG,y:bandT-bandH,width:CW,height:bandH,color:grey});
 tx('Name:',MG+60,bandT-22,10,true);page.drawRectangle({x:MG+190,y:bandT-27,width:140,height:15,color:white});tx(ab.name||'',MG+195,bandT-23,10.5,false,ink,'l',140);
 tx('WPK:',MG+60,bandT-44,10,true);page.drawRectangle({x:MG+190,y:bandT-49,width:120,height:15,color:white});tx(String(ab.jahr||''),MG+250,bandT-45,11,false,ink,'c');
 var cx0=MG+340,cy=bandT-17;
 ABR_ROWS.forEach(function(row,ri){var x=cx0;row.forEach(function(lab){var on=ab.fn.indexOf(lab.trim())>=0,L=lab.trim();page.drawRectangle({x:x,y:cy-ri*16-1,width:8,height:8,borderColor:ink,borderWidth:0.7,color:white});if(on){page.drawLine({start:{x:x+1,y:cy-ri*16},end:{x:x+7,y:cy-ri*16+6},thickness:1.1,color:ink});page.drawLine({start:{x:x+1,y:cy-ri*16+6},end:{x:x+7,y:cy-ri*16},thickness:1.1,color:ink});}
  tx(L,x+12,cy-ri*16,9,on);x+=12+(on?B:F).widthOfTextAtSize(L,9)+18;});});
 var cols=[['Datum',13],['Art der Ausgabe',34],['Bezeichnung / Kfz-Kennzeichen',32.2],['Beleg Nr.',10.8],['Betrag',13.3],['Währung',9.8],['Umrechnung',13.8],['in EUR',14.7],['Info / Begründung / Zusatz',41]];
 var tw0=cols.reduce(function(a,c){return a+c[1];},0);cols.forEach(function(c){c[1]=c[1]*CW/tw0;});
 var tT=bandT-bandH-8,hh=22,rh=10.8,N=ABR_MAX,x=MG;
 page.drawRectangle({x:MG,y:tT-hh,width:CW,height:hh,color:yel,borderColor:line,borderWidth:0.6});
 cols.forEach(function(c,ci){tx(c[0],x+c[1]/2,tT-14,7.5,true,ink,'c',c[1]);x+=c[1];});
 var tot=0;
 var AR=allRows.slice((sheet-1)*N,sheet*N);
 for(var k=0;k<N;k++){var y=tT-hh-(k+1)*rh,r=AR[k],xx=MG;
  page.drawLine({start:{x:MG,y:y},end:{x:MG+CW,y:y},thickness:0.4,color:line});
  if(r){var e=abEur(r);if(e!=null)tot+=e;var b=pnum(r.betrag),kk=pnum(r.kurs);
   var vals=[[dd(r.datum),'l'],[r.art||'','l'],[r.bez||'','l'],[r.beleg!=null&&r.beleg!==''?String(r.beleg):'','r'],[b!=null?fmt(b,2):'','r'],[b!=null?curOf(r):'','l'],[b!=null&&kk!=null?String(kk).replace('.',','):'','r'],[e!=null?fmt(e,2)+' €':'','r'],[r.info||'','l']];
   vals.forEach(function(v,ci){var w=cols[ci][1],fs=7.5;if(ci===8||ci===1||ci===2){var vt=wa(v[0]);while(fs>5.5&&F.widthOfTextAtSize(vt,fs)>w-6)fs-=0.25;}tx(v[0],v[1]==='r'?xx+w-3:xx+3,y+3,fs,ci===7,ci===7&&e<0?red:ink,v[1]==='r'?'r':'l',w);xx+=w;});}
 }
 var gy=tT-hh-N*rh;x=MG;for(var ci=0;ci<=cols.length;ci++){page.drawLine({start:{x:x,y:tT},end:{x:x,y:gy},thickness:0.5,color:line});if(ci<cols.length)x+=cols[ci][1];}
 page.drawRectangle({x:MG,y:tT-hh,width:CW,height:hh,borderColor:line,borderWidth:0.6});
 var incoming=running;running+=tot;tot=running;
 var hx=MG+cols.slice(0,7).reduce(function(a,c){return a+c[1];},0),hw=cols[7][1],vor=pnum(ab.vorschuss)||0,aus=tot-vor;
 var fT=gy;page.drawRectangle({x:MG,y:MG,width:CW,height:fT-MG,color:grey});
 var c3=MG+cols[0][1]+cols[1][1],c5=c3+cols[2][1]+cols[3][1];
 page.drawRectangle({x:hx,y:fT-16,width:hw,height:14,color:white});tx(fmt(tot,2)+' €',hx+hw-3,fT-12,9,true,tot<0?red:ink,'r');

 if(sheetCount>1){
  tx(sheet===sheetCount?'Gesamtbetrag':'Übertrag auf Blatt '+(sheet+1),hx-6,fT-12,9,true,ink,'r');
  if(sheet>1)tx('Davon Übertrag: '+fmt(incoming,2)+' €',MG+8,fT-12,8,false);
 }
 if(sheet<sheetCount)continue;
 tx('Gegenrechnung Vorschuss:',c3+4,fT-32,10,false);tx('Vorschuss:',hx-6,fT-32,10,false,ink,'r');page.drawRectangle({x:hx,y:fT-36,width:hw,height:14,color:white});tx(fmt(vor,2)+' €',hx+hw-3,fT-32,9,false,ink,'r');
 tx(aus<0?'Rückzahlung an die WPK:':'Auszahlungsbetrag:',hx-6,fT-50,10,true,ink,'r');page.drawRectangle({x:hx,y:fT-54,width:hw,height:14,color:white});tx(fmt(aus,2)+' €',hx+hw-3,fT-50,9.5,true,aus<0?red:ink,'r');
 tx('Zahlung an',c3-6,fT-72,10,false,ink,'r');page.drawRectangle({x:c3,y:fT-76,width:cols[2][1]+cols[3][1],height:14,color:white});tx(ab.iban||'',c3+4,fT-72,10,false);tx('IBAN',c3+4,fT-84,6.5,false,mute);
 var sy=MG+8,sh=24;tx('Datum:',MG+8,sy+9,10,false);page.drawRectangle({x:MG+cols[0][1],y:sy,width:cols[1][1],height:sh,color:white});tx(dd(ab.datum),MG+cols[0][1]+cols[1][1]/2,sy+8,10,false,ink,'c');
 tx('Unterschrift:',c5-6,sy+9,10,false,ink,'r');page.drawRectangle({x:c5,y:sy,width:cols[4][1]+cols[5][1]+cols[6][1],height:sh,color:white});
 tx('Prüfung:',hx+hw-6,sy+9,10,false,ink,'r');page.drawRectangle({x:hx+hw,y:sy,width:cols[8][1],height:sh,color:white});
 }
 var BL=bOrder().filter(b=>!ab.rows.some(r=>r.id===b.pos&&paidDirect(r))),MR=allRows.find(function(x){return x.auto;});
 if(BL.length||MR)tx('Anlagen: '+[MR?'Liste Mitfahrerbeiträge':'',BL.length?BL.length+(BL.length===1?' Beleg':' Belege'):''].filter(Boolean).join(', ')+' (folgende Seiten)',MG+8,sy+sh+6,8,false,mute);
 if(MR){var PW=595.28,PH=841.89,pp=doc.addPage([PW,PH]),yy=PH-MG-20,L=MR.list,cw=[165,95,65,65,75,0];cw[5]=PW-2*MG-cw[0]-cw[1]-cw[2]-cw[3]-cw[4];
  var head=function(){pp.drawText(wa('Anlage: Mitfahrerbeiträge'+(MR.bez?' · '+MR.bez:'')),{x:MG,y:yy,size:13,font:B,color:ink});yy-=16;pp.drawText(wa((ab.name?ab.name+' · ':'')+'WPK '+(ab.jahr||new Date().getFullYear())+' · bezahlte Beiträge laut Planung'),{x:MG,y:yy,size:9,font:F,color:mute});yy-=20;
   var xx2=MG;['Name','Tour','Betrag','bezahlt am','Zahlart','Bemerkung'].forEach(function(hd,i){pp.drawRectangle({x:xx2,y:yy-4,width:cw[i],height:16,color:yel});pp.drawText(wa(hd),{x:xx2+4,y:yy+1,size:8.5,font:B,color:ink});xx2+=cw[i];});yy-=18;};
  head();
  L.forEach(function(x){if(yy<MG+40){pp=doc.addPage([PW,PH]);yy=PH-MG-20;head();}var xx2=MG,vals=[x.n,x.f,fmt(x.b,2)+' €',dd(x.d),x.z||'',x.note];
   vals.forEach(function(v,i){var t=wa(v||''),w=cw[i]-8;while(t&&F.widthOfTextAtSize(t,8.5)>w)t=t.slice(0,-1);pp.drawText(t,{x:i===2?xx2+cw[i]-4-F.widthOfTextAtSize(t,8.5):xx2+4,y:yy,size:8.5,font:F,color:ink});xx2+=cw[i];});
   pp.drawLine({start:{x:MG,y:yy-4},end:{x:PW-MG,y:yy-4},thickness:0.4,color:grey});yy-=15;});
  var sumM=L.reduce(function(a,x){return a+x.b;},0);yy-=6;pp.drawText(wa('Summe: '+L.length+(L.length===1?' Person':' Personen')+' · '+fmt(sumM,2)+' €'),{x:MG,y:yy,size:10,font:B,color:ink});}
 if(abMulti()){var SPL2=abByTour(true);if(SPL2.length){var sp=doc.addPage([595.28,841.89]),sy2=841.89-MG-20,cw2=[200,110,110,110];sp.drawText(wa('Aufteilung nach Touren · '+abScopeTxt()),{x:MG,y:sy2,size:13,font:B,color:ink});sy2-=26;var sx=MG;['Tour','Ausgaben','Beiträge','Saldo'].forEach(function(hd,i){sp.drawRectangle({x:sx,y:sy2-4,width:cw2[i],height:16,color:yel});sp.drawText(wa(hd),{x:sx+4,y:sy2+1,size:8.5,font:B,color:ink});sx+=cw2[i];});sy2-=18;var tA=0,tB=0;
  SPL2.forEach(function(x){tA+=x.aus;tB+=x.beitr;var vals=[(x.t||'gemeinsam')+(x.n?' ('+x.n+' Pers.)':''),fmt(x.aus,2)+' €',x.beitr?'-'+fmt(x.beitr,2)+' €':'–',fmt(x.aus-x.beitr,2)+' €'],xx3=MG;vals.forEach(function(v,i){var t=wa(v);sp.drawText(t,{x:i?xx3+cw2[i]-4-F.widthOfTextAtSize(t,9):xx3+4,y:sy2,size:9,font:i===3?B:F,color:ink});xx3+=cw2[i];});sp.drawLine({start:{x:MG,y:sy2-4},end:{x:MG+530,y:sy2-4},thickness:0.4,color:grey});sy2-=16;});
  sy2-=6;sp.drawText(wa('Gesamt: Ausgaben '+fmt(tA,2)+' € · Beiträge '+fmt(tB,2)+' € · Saldo '+fmt(tA-tB,2)+' €'),{x:MG,y:sy2,size:10,font:B,color:ink});sy2-=16;sp.drawText(wa('„gemeinsam“: Ausgaben ohne Tourzuordnung, z. B. für den ganzen Konvoi.'),{x:MG,y:sy2,size:8.5,font:F,color:mute});}}
 ABLP=doc.getPageCount();
 if(BL.length&&!ABNOB){
  function cap(pg,pw,ph,t1,t2){var w1=B.widthOfTextAtSize(t1,10),w2=t2?F.widthOfTextAtSize(t2,8.5):0,bw=Math.min(pw-2*MG,Math.max(w1,w2)+14);pg.drawRectangle({x:MG,y:ph-MG-(t2?30:18),width:bw,height:t2?30:18,color:white,opacity:0.92,borderColor:line,borderWidth:0.6});pg.drawText(t1,{x:MG+7,y:ph-MG-13,size:10,font:B,color:ink});if(t2){var s2=t2;while(F.widthOfTextAtSize(s2,8.5)>bw-14&&s2.length>4)s2=s2.slice(0,-2);pg.drawText(s2,{x:MG+7,y:ph-MG-25,size:8.5,font:F,color:mute});}}
  var STP=P0.rgb(0.72,0.11,0.11),stamp=function(pg,x,yt,n){if(!n)return;var t=String(n),sz=t.length>2?17:21,w=Math.max(46,B.widthOfTextAtSize(t,sz)+18),h=46;pg.drawRectangle({x:x,y:yt-h,width:w,height:h,color:P0.rgb(1,1,1),opacity:0.92,borderColor:STP,borderWidth:2.2});pg.drawText('POS.',{x:x+(w-B.widthOfTextAtSize('POS.',7))/2,y:yt-13,size:7,font:B,color:STP});pg.drawText(t,{x:x+(w-B.widthOfTextAtSize(t,sz))/2,y:yt-h+8,size:sz,font:B,color:STP});};
  for(var bi=0;bi<BL.length;bi++){var bm=BL[bi],c=bCaption(bm,allRows),t1=wa('Anlage '+(bi+1)+' von '+BL.length+' · '+c.pos),t2=wa(c.det),o=await bGet(bm.id);
   if(!o||!o.data){var ep=doc.addPage([595.28,841.89]);cap(ep,595.28,841.89,t1,t2);ep.drawText(wa('Die Datei „'+bm.name+'“ ist in diesem Browser nicht mehr vorhanden.'),{x:MG,y:841.89-MG-60,size:10,font:F,color:red});continue;}
   if(bm.type==='img'){
    var im=await doc.embedJpg(await receiptJpeg(o)),land=im.width>im.height*1.05,PW=land?841.89:595.28,PH=land?595.28:841.89,pg=doc.addPage([PW,PH]),top=PH-MG-38,aw=PW-2*MG,ah=top-MG,sc=Math.min(aw/im.width,ah/im.height),iw=im.width*sc,ih=im.height*sc;
    pg.drawImage(im,{x:MG+(aw-iw)/2,y:MG+(ah-ih),width:iw,height:ih});cap(pg,PW,PH,t1,t2);stamp(pg,MG+(aw-iw)/2+8,MG+ah-8,c.n);
   }else{
    try{var src=await P0.PDFDocument.load(new Uint8Array(o.data),{ignoreEncryption:true}),eps=await doc.embedPages(src.getPages());
     eps.forEach(function(ep,j){var l2=ep.width>ep.height*1.05,PW2=l2?841.89:595.28,PH2=l2?595.28:841.89,p2=doc.addPage([PW2,PH2]),top2=PH2-MG-38,aw2=PW2-2*MG,ah2=top2-MG,s2=Math.min(aw2/ep.width,ah2/ep.height),w2=ep.width*s2,h2=ep.height*s2,x2=MG+(aw2-w2)/2,y2=MG+(ah2-h2);
      p2.drawPage(ep,{x:x2,y:y2,width:w2,height:h2});p2.drawRectangle({x:x2,y:y2,width:w2,height:h2,borderColor:grey,borderWidth:0.6});
      cap(p2,PW2,PH2,eps.length>1?wa('Anlage '+(bi+1)+' von '+BL.length+' · '+c.pos+' · Seite '+(j+1)+' von '+eps.length):t1,t2);stamp(p2,x2+8,y2+h2-8,c.n);});
    }catch(err){var fp=doc.addPage([595.28,841.89]);cap(fp,595.28,841.89,t1,t2);fp.drawText(wa('Die PDF-Datei „'+bm.name+'“ konnte nicht eingefügt werden (evtl. geschützt oder beschädigt).'),{x:MG,y:841.89-MG-60,size:10,font:F,color:red});fp.drawText(wa('Bitte den Beleg separat einreichen.'),{x:MG,y:841.89-MG-74,size:10,font:F,color:ink});}
   }
  }
 }
 return await doc.save();
}
async function saveBlob(blob,fn){
 var dl=dlP?await dlP:null;
 if(dl){try{await dl.save({filename:fn,data:blob});return '<span class="ok">Gespeichert.</span>';}catch(e){var c=e&&e.code;return c==='declined'?'Speichern abgebrochen.':'<span class="err">Download ist in dieser Ansicht nicht möglich.</span>';}}
 var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
 return '<span class="ok">Erstellt:</span> '+esc(fn);
}

/* ---------- Sichern ---------- */
$('btnCopy').addEventListener('click',function(){
 var txt=JSON.stringify({roadbook:S,maps:M}),ta=$('bak');ta.value=txt;
 function fb(){ta.focus();ta.select();$('bmsg').textContent='Text ist markiert. Mit Strg+C kopieren.';}
 try{navigator.clipboard.writeText(txt).then(function(){$('bmsg').textContent='In die Zwischenablage kopiert ('+Math.round(txt.length/1024)+' KB).';},fb);}catch(e){fb();}
});
function drawDev(){var h=$('devbody');if(!h)return;
 if(!C.on){h.innerHTML='<p class="small">Der Abgleich braucht eine Internetverbindung zur Datenbank. Sie ist gerade nicht erreichbar.</p>';return;}
 if(!C.konvoi){h.innerHTML='<p class="small">Schalte den Abgleich einmal ein. Danach verbindest du dein Handy per QR-Code. Alles, was du an einem Gerät änderst (Route, Abgaben, Ladeplan, Tankprotokoll, Abrechnung mit Belegen), erscheint wenige Sekunden später auf den anderen. Die Daten liegen verschlüsselt auf dem Server.</p><label for="devname">Dein Name</label><div class="line"><input id="devname" autocomplete="name" value="'+esc(MYNAME||(typeof ab!=='undefined'&&ab&&ab.name?String(ab.name).split(' ')[0]:''))+'" placeholder="z. B. Björn"><button type="button" class="primary" id="devstart">Abgleich einschalten</button></div><p class="small" id="devmsg" aria-live="polite"></p>';return;}
 var u=deviceUrl(),own=C.owner;
 h.innerHTML='<p class="ok small"><b>Abgleich ist eingeschaltet.</b> '+esc(C.lastSave?'Zuletzt gespeichert '+tfmt.format(C.lastSave)+'.':'')+'</p>'
  +'<h4 class="devh">'+(own?'Eigenes Gerät verbinden':'Auf einem weiteren Gerät öffnen')+'</h4><div class="devqr">'+(function(){try{return qrLater(u,190);}catch(e){return '';}})()+'<div><p class="small">Öffne auf dem Handy die Kamera und scanne den Code, oder schicke dir den Link selbst. '+(own?'Das Gerät arbeitet dann mit vollen Rechten an deinem Roadbook.':'')+'</p><div class="row"><button type="button" id="devcopy">Link kopieren</button>'+(navigator.share?'<button type="button" id="devshare">Teilen …</button>':'')+'</div>'
  +(own?'<p class="small warn">Diesen Gerätelink nur für deine eigenen Geräte verwenden und nicht weitergeben.</p>':'')+'</div></div>'
  +(own?'<h4 class="devh">Gruppenmitglieder</h4><p class="small">Für andere Personen gibt es einen eigenen Einladungslink ohne Verwaltungsrechte.</p><button type="button" id="devinv">Gruppenmitglieder einladen</button>':'')
  +'<p class="small mute" style="margin-top:10px">Die Mitfahrerliste mit den persönlichen Daten wird aus Datenschutzgründen nicht abgeglichen. Lade sie auf jedem Gerät selbst hoch, wenn du sie dort brauchst.</p><p class="small" id="devmsg" aria-live="polite"></p>';}
$('devcard').addEventListener('click',async function(e){var t=e.target.closest('button');if(!t)return;var m=$('devmsg');
 if(t.id==='devstart'){var n=$('devname').value.trim();if(!n){m.textContent='Bitte deinen Namen eintragen.';return;}MYNAME=n;try{localStorage.setItem('roadbook-name',n);}catch(x){}t.disabled=true;m.textContent='Abgleich wird eingerichtet …';
  var ok=false;try{ok=await startInvite(true);}catch(x){}t.disabled=false;if(!ok){m.textContent='Das hat nicht geklappt. Bitte Internetverbindung prüfen.';return;}drawDev();toast('Abgleich eingeschaltet. Scanne jetzt den QR-Code mit dem Handy.');return;}
 if(t.id==='devcopy'){var u=deviceUrl();try{await navigator.clipboard.writeText(u);m.textContent='Link kopiert.';}catch(x){m.textContent=u;}return;}
 if(t.id==='devshare'){try{await navigator.share({title:'Roadbook auf meinem Gerät öffnen',url:deviceUrl()});}catch(x){}return;}
 if(t.id==='devinv'){showInvite();return;}});
async function offPrep(){var b=$('offGo'),L=$('offlist');b.disabled=true;var steps=[['App für den Offline-Start',async function(){
 if(!navigator.serviceWorker||!navigator.serviceWorker.controller||!window.caches)throw Error('Offline-Start noch nicht aktiv');
 if((await shellCheck()).length)throw Error('App-Dateien fehlen');
 }],['Abgleich und Anhänge auf diesem Gerät',async function(){var result=await deviceSynchronize();if(result.missing||result.notUploaded||!deviceSaved()||!billSaved()||C.konvoi&&(!deviceLast||C.offlineSid||C.readFailed||deviceReadErrors.size||Object.keys(C.dirty).length||Object.keys(AS.dirty).length))throw Error('Offline-Sicherung offen');
 }],['Programmteile für PDF und Excel',async function(){await needLib('pdf');await needLib('xlsx');await needLib('zip');}],
 ['PDF-Leser',async function(){await lpPdfLib();}],
 ['Texterkennung (Deutsch und Englisch, einige MB)',async function(){var T=await lpLoadLib(),w=await T.createWorker('deu+eng',1,lpOcrOpts());await w.terminate();}],
 ['Fotos der Ansprechpartner',async function(){var U=(S.kontakte||[]).map(function(k){return kPhoto(k.name);}).filter(Boolean);await Promise.all(U.map(function(u){return fetch(u,{mode:'no-cors'});}));}],
 ['Roadbook-Karten der Hin- und Rückfahrt',async function(){mapsFailed=false;await Promise.resolve(ensureMaps());if(mapsFailed)throw Error('Karten fehlen');}]],ok=0;
 L.innerHTML=steps.map(function(x,i){return '<li data-i="'+i+'"><span class="offst">…</span>'+esc(x[0])+'</li>';}).join('');
 for(var i=0;i<steps.length;i++){var li=L.querySelector('[data-i="'+i+'"] .offst');li.textContent='lädt';try{await steps[i][1]();li.textContent='✓';li.className='offst ok';ok++;}catch(e){li.textContent='fehlt';li.className='offst bad';}}
 try{if(ok===steps.length)localStorage.setItem('roadbook-offline',String(Date.now()));else localStorage.removeItem('roadbook-offline');}catch(e){toast('Offline-Status konnte nicht gespeichert werden.');}
 b.disabled=false;b.textContent='Erneut vorbereiten';toast(ok===steps.length?'Alles für unterwegs geladen.':'Nicht alles konnte geladen werden. Bitte mit Internet erneut versuchen.');}
$('offGo').addEventListener('click',offPrep);
/* Hinweis: als App installieren */
var INSTEV=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();INSTEV=e;drawInst();});
function isStandalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;}
function drawInst(){var h=$('stinst');if(!h)return;var hide=false;try{hide=!!localStorage.getItem('roadbook-install-hide');}catch(e){}
 if(isStandalone()||hide){h.innerHTML='';return;}var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 var how=INSTEV?'<button type="button" class="primary" id="instGo">App installieren</button>':ios?'<ol class="small"><li>Unten in Safari auf <b>Teilen</b> tippen (Quadrat mit Pfeil).</li><li><b>Zum Home-Bildschirm</b> wählen und mit <b>Hinzufügen</b> bestätigen.</li></ol>':'<p class="small">Im Browsermenü <b>App installieren</b> bzw. <b>Zum Startbildschirm hinzufügen</b> wählen.</p>';
 h.innerHTML='<div class="stinst"><button type="button" class="stix" id="instX" aria-label="Hinweis ausblenden">✕</button><b>Als App auf den Startbildschirm</b><p class="small">Dann startet das Roadbook im Vollbild ohne Browserleisten und funktioniert auch offline.</p>'+how+'</div>';}
document.addEventListener('click',async function(e){var t=e.target;if(t.id==='instX'){try{localStorage.setItem('roadbook-install-hide','1');}catch(x){}drawInst();}
 else if(t.id==='instGo'&&INSTEV){INSTEV.prompt();try{await INSTEV.userChoice;}catch(x){}INSTEV=null;drawInst();}});
window.addEventListener('appinstalled',function(){drawInst();});
(function(){var on=false;try{on=!!localStorage.getItem('roadbook-zugang');}catch(e){}$('gatecard').hidden=!on;$('gateOut').addEventListener('click',function(){var b=this;if(b.dataset.ask!=='1'){b.dataset.ask='1';b.textContent='Wirklich abmelden?';$('gatemsg').textContent='Beim nächsten Öffnen fragt die App wieder nach dem Passwort. Deine Daten auf diesem Gerät bleiben erhalten.';setTimeout(function(){if(b.isConnected){b.dataset.ask='';b.textContent='Auf diesem Gerät abmelden';}},5000);return;}try{localStorage.removeItem('roadbook-zugang');}catch(e){}location.reload();});})();
$('rstAsk').addEventListener('click',function(){if(C.on&&C.role!=='planer'){$('rstmsg').textContent='Nur die Planung kann das Roadbook leeren.';return;}$('rstBox').hidden=false;this.hidden=true;$('rstmsg').textContent='';});
$('rstNo').addEventListener('click',function(){$('rstBox').hidden=true;$('rstAsk').hidden=false;});
$('rstGo').addEventListener('click',function(){const shared=rbLinks();for(const link of Object.values(shared))if(link.scope===shareContext())link.paused=true;rbLinksSave(shared);try{jvSnap();}catch(x){}var keepAr=S.archiv||[],keepCk=S.check&&S.check.lists||null;try{S.abgaben.forEach(function(a){(a.fotos||[]).forEach(function(f){fDel(f.id);});});}catch(x){}var keepI=S.infos,keepK=S.kontakte,oldA=(S.abgaben||[]).map(function(a){return a.id;}),oldT=Object.keys(S.tank||{});
 S=D0();S.infos=keepI||[];S.kontakte=keepK&&keepK.length?keepK:[{rolle:'',name:'',tel:''}];S.archiv=keepAr;S.check={lists:keepCk,done:{}};
 try{LPF=null;drawLpf();lpMsg('');}catch(x){}selL='';selP=0;bAll=false;M={};try{saveMaps();}catch(x){}
 if($('rstAb').checked&&typeof ab!=='undefined'&&ab){purgeReceiptDrafts();(ab.belege||[]).forEach(function(b){try{bDel(b.id);}catch(x){}});ab.rows=[];ab.belege=[];ab.finance={};try{abSave();}catch(x){}}
 initAll();touch('konvoi','strecke','route','fahrzeuge','bestand','unterkunft','titelbild','mitfahrer','beitraege','rueck','bericht','checklisten','archiv','aufgaben','zeitbuch','umladen');oldT.forEach(function(k){touch('tank:'+k);});oldA.forEach(function(id){touch('abgabe:'+id);});
 try{drawAbr();drawTank();drawMfl();drawFzImp();drawOhneFz();drawBericht();}catch(x){}
 $('rstBox').hidden=true;$('rstAsk').hidden=false;$('rstmsg').innerHTML='<span class="ok">Das Roadbook ist leer. Infoseiten, Ansprechpartner, Checklisten-Vorlagen und Jahresvergleich sind erhalten.</span>';toast('Roadbook geleert.');});
$('btnLoad').addEventListener('click',function(){
 if(C.on&&C.role!=='planer'){$('bmsg').textContent='Nur die Planung kann Daten laden.';return;}
 try{var d=JSON.parse($('bak').value),rb=d&&d.roadbook?d.roadbook:d;if(!rb||typeof rb!=='object'||!rb.start)throw 0;
  var old=S.abgaben.map(function(a){return a.id;});mergeInto(rb);if(d.maps&&typeof d.maps==='object')M=Object.assign(M,d.maps);initAll();
  touch('konvoi','strecke','route','fahrzeuge','bestand','unterkunft','titelbild','mitfahrer','beitraege');Object.keys(S.tank).forEach(function(k){touch('tank:'+k);});S.abgaben.forEach(function(a){touch('abgabe:'+a.id);});old.forEach(function(id){if(!S.abgaben.some(function(a){return a.id===id;}))touch('abgabe:'+id);});
  $('bmsg').textContent='Daten geladen.';}
 catch(e){$('bmsg').textContent='Das sind keine gültigen Roadbook-Daten.';}
});

/* ---------- Reiter ---------- */
var TABS=['cockpit','planung','paeckchen','abrechnung'];
function setTab(n){$('v-start').hidden=true;document.body.classList.remove('onstart');
 var jump=null;if(n==='tanken'){n='abrechnung';jump='sec-tank';}if(n==='roadbook'){n='planung';jump='rb';}
 if(TABS.indexOf(n)<0)n='planung';
 TABS.forEach(function(k){$('v-'+k).hidden=k!==n;$('tab-'+k).setAttribute('aria-selected',k===n?'true':'false');$('tab-'+k).tabIndex=k===n?0:-1;});
 var tb=$('tab-'+n).querySelector('b');$('navcur').textContent=tb?tb.textContent:n;
 if(n==='paeckchen'){drawAbg();drawLadeplan();}if(n==='abrechnung'){drawAbr();drawTank();}if(typeof APP!=='undefined'){if(APP.pid&&APP.tab!==n){var o=$('v-'+APP.tab);if(o){o.classList.remove('inpanel');}APP.pid='';}APP.tab=n;headUpdate();if(jump)openPanel(jump==='rb'?'vorschau':'tank',true);}
}

window.addEventListener('hashchange',function(){if(/access_token|type=|einladung=/.test(location.hash))return;var t=(location.hash||'').slice(1);if(TABS.indexOf(t)>=0||t==='tanken'||t==='roadbook'){if(APP.pid)closePanel(false);setTab(t);}});

/* ---------- App-Gerüst: Kacheln, Bereichsseiten, aufklappbare Einträge ---------- */
var IC={flag:'M5 21V4M5 4h11l-2 4 2 4H5',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
 truck:'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',coins:'M12 3a8 8 0 1 0 0 18 8 8 0 0 0 0-18M15 9.5a3.5 3.5 0 1 0 0 5M8 11h5M8 13h5',
 bed:'M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',route:'M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
 doc:'M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6',map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',save:'M12 3v12M8 11l4 4 4-4M4 17v3h16v-3',
 book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7',pdf:'M14 3H6v18h12V7zM14 3v4h4M12 11v6M9 14l3 3 3-3',
 box:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',list:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
 plan:'M3 7h18v10H3zM9 7v10M15 7v10',gift:'M4 8h16v4H4zM5 12h14v9H5zM12 8v13M12 8S11 4 8.5 4a2 2 0 0 0 0 4M12 8s1-4 3.5-4a2 2 0 0 1 0 4',
 receipt:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',fuel:'M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3',
 drop:'M12 3v10M8 9l4 4 4-4M4 15h4l2 3h4l2-3h4v5H4z',back:'M15 5l-7 7 7 7',inv:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M3 21v-1a6 6 0 0 1 12 0v1M19 8v6M16 11h6',
 leave:'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M3 21v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 1 0 0-6M21 21v-1a5 5 0 0 0-4-4.9',report:'M14 3H6v18h12V7zM14 3v4h4M9 14l2 2 4-4',chev:'M6 9l6 6 6-6'};
function ico(n,cls){return '<svg class="ico'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>';}
function sumTxt(id,n){var el=$(id);if(!el)return '';return [].slice.call(el.children,0,n||1).map(function(d){var b=d.querySelector('b'),s=d.querySelector('span');return b?(b.textContent+(s?' '+s.textContent:'')).trim():'';}).filter(Boolean).join(' · ');}
function cnt(q){return document.querySelectorAll(q).length;}
function plural(n,a,b){return n+' '+(n===1?a:b);}
/* ---------- Abschlussbericht ---------- */
var BR_ORGA=[['planung','Vorbereitung und Planung'],['komm','Kommunikation im Team'],['fahrt','Fahrt und Route'],['unterkunft','Übernachtungen'],['grenze','Grenzen und Zoll'],['verteilung','Verteilung vor Ort'],['versorgung','Versorgung und Pausen']];
var BR_RATE=['','schlecht','mäßig','in Ordnung','gut','sehr gut'];
var BR_LISTS={gut:{t:'Was gut lief',ph:'Was hat gut geklappt?',sug:['Pünktliche Abfahrt','Gute Stimmung im Team','Grenzübertritt ohne lange Wartezeit','Herzlicher Empfang vor Ort','Unterkunft war gut organisiert','Route ohne Probleme']},
 schlecht:{t:'Was nicht so gut lief',ph:'Was war schwierig oder sollte besser werden?',sug:['Lange Wartezeit an der Grenze','Kommunikation unterwegs','Abstimmung mit den Partnern vor Ort','Zu knappe Zeitplanung','Probleme mit einem Fahrzeug','Unterkunft']},
 ideen:{t:'Ausblick und Ideen',ph:'Was nehmen wir uns für das nächste Jahr vor?',sug:['Früher mit der Planung beginnen','Kontakte vor Ort vorab anrufen','Mehr Pausen einplanen','Fahrerwechsel besser abstimmen']}};
function B0(){return{autor:'',datum:'',fazit:'',gut:[],schlecht:[],ideen:[],vtext:'',vnote:{},orga:{},ocom:{},otext:'',kontakte:[]};}
function brNorm(){var b=S.bericht;if(!b||typeof b!=='object')b=S.bericht=B0();var z=B0();for(var k in z)if(b[k]==null||typeof b[k]!==typeof z[k]||(Array.isArray(z[k])&&!Array.isArray(b[k])))b[k]=z[k];
 ['gut','schlecht','ideen'].forEach(function(k){b[k]=b[k].filter(function(x){return x&&typeof x==='object';});b[k].forEach(function(x){if(!x.id)x.id=rid();if(x.t==null)x.t='';});});b.kontakte.forEach(function(x){if(!x.id)x.id=rid();});return b;}
function brT(){touch('bericht');}
function brCrew(){var n=[];fzRows().forEach(function(x){[x.o.leiter].concat(splitNames(x.o.crew)).forEach(function(v){v=String(v||'').trim();if(v&&n.indexOf(v)<0)n.push(v);});});(S.ohneFz||[]).forEach(function(v){if(v&&n.indexOf(v)<0)n.push(v);});return n;}
function brAbg(){return S.abgaben.slice().sort(function(a,b){return String(a.datum||'').localeCompare(String(b.datum||''));});}
function brPk(o){var r={j:0,m:0,u:0};for(var k in o||{})if(r[k[0]]!=null)r[k[0]]+=num(o[k]);return r;}
function brStats(){var st={km:0,tage:0,fz:fzRows().length,pers:brCrew().length,ld:sumObj(loadedByCat()),ab:0,orte:0,lit:0};
 try{var R=sched();st.km=R.total||0;if(rueckOn())withTrip(S.rueck,function(){var R2=sched();st.km+=R2.total||0;});}catch(e){}
 var o=[];S.abgaben.forEach(function(a){st.ab+=sumObj(a.pk||{});var k=String(a.ort||'').trim().toLowerCase();if(k&&o.indexOf(k)<0)o.push(k);});st.orte=o.length;
 Object.keys(S.tank||{}).forEach(function(k){(S.tank[k].rows||[]).forEach(function(r){if(r.was==='D'||r.was==='B')st.lit+=num(r.menge);});});
 var d0=S.date,d1=(S.rueck&&S.rueck.date)||'';brAbg().forEach(function(a){if(a.datum&&a.datum>d1)d1=a.datum;});
 if(d0&&d1&&d1>=d0)st.tage=Math.round((new Date(d1)-new Date(d0))/864e5)+1;st.von=d0;st.bis=d1;return st;}
function brDone(){var b=brNorm(),n=0;if(b.fazit.trim())n++;if(b.gut.some(function(x){return x.t.trim();}))n++;if(b.schlecht.some(function(x){return x.t.trim();}))n++;
 if(b.vtext.trim()||Object.keys(b.vnote).some(function(k){return String(b.vnote[k]||'').trim();}))n++;if(Object.keys(b.orga).some(function(k){return b.orga[k];})||b.otext.trim())n++;if(b.kontakte.length)n++;if(b.ideen.some(function(x){return x.t.trim();}))n++;return n;}
function brSecHead(id,icon,cls,title,sub){return '<div class="brh"><span class="stdot '+cls+'">'+i2(icon)+'</span><span class="stt"><b class="stn">'+esc(title)+'</b>'+(sub?'<span class="stm">'+sub+'</span>':'')+'</span></div>';}
function brList(k){var b=S.bericht,L=b[k],cfg=BR_LISTS[k],have=L.map(function(x){return x.t.trim().toLowerCase();});
 return '<ul class="blist '+k+'" data-bl="'+k+'">'+L.map(function(x){return '<li data-bi="'+x.id+'"><span class="bdot"></span><input id="bl-'+k+'-'+x.id+'" data-blt value="'+esc(x.t)+'" placeholder="'+esc(cfg.ph)+'" aria-label="'+esc(cfg.t)+'"><button type="button" class="bx" data-bldel aria-label="Punkt entfernen">×</button></li>';}).join('')+'</ul>'
  +'<button type="button" class="baddl" data-bladd="'+k+'"><span class="stins">+</span>Punkt hinzufügen</button>'
  +(function(){var s=cfg.sug.filter(function(t){return have.indexOf(t.toLowerCase())<0;});return s.length?'<div class="bsug"><span class="small">Vorschläge:</span>'+s.map(function(t){return '<button type="button" data-blsug="'+k+'">'+esc(t)+'</button>';}).join('')+'</div>':'';})();}
function brKHead(c){var ini=(c.name||c.org||'?').split(/\s+/).map(function(w){return w[0];}).join('').slice(0,2).toUpperCase();
 return '<div class="stl"><span class="stdot kav">'+(c.name||c.org?'<b>'+esc(ini)+'</b>':i2('user'))+'</span><span class="stt"><span class="stk">'+esc([c.funktion,c.ort].filter(Boolean).join(' · ')||'Kontakt vor Ort')+'</span><b class="stn'+(c.name||c.org?'':' open')+'">'+esc(c.name||c.org||'Name offen')+'</b><span class="stm">'+esc([c.name?c.org:'',c.wer?'Kontakt: '+c.wer:''].filter(Boolean).join(' · ')||'Einrichtung, Funktion und wer Kontakt hatte')+'</span></span>'+(c.tel?'<a class="kcall" href="'+esc(telHref(c.tel,regionOf()))+'" aria-label="Anrufen">'+i2('phone')+'</a>':'')+'</div>';}
function drawBericht(){var host=$('brbody');if(!host)return;var b=brNorm(),st=brStats(),ab=brAbg(),done=brDone();
 var h='<div class="rbhero brhero"><span class="stk">Abschlussbericht</span><h3>'+esc(tourLabel()||'Weihnachtspäckchenkonvoi')+'</h3><div class="rbroute">'+esc([st.von?dde(st.von):'',st.bis&&st.bis!==st.von?dde(st.bis):''].filter(Boolean).join(' bis '))+'<span>'+done+' von 7 Abschnitten ausgefüllt</span></div>'
  +'<div class="brprog"><i style="width:'+Math.round(done/7*100)+'%"></i></div>'
  +'<div class="sum">'+[[st.km?kmf(st.km):'–','gefahren'],[st.tage||'–',st.tage===1?'Tag':'Tage'],[st.fz,st.fz===1?'Fahrzeug':'Fahrzeuge'],[st.pers||'–','Personen'],[st.ab+(st.ld?' / '+st.ld:''),'Päckchen verteilt'],[st.orte,st.orte===1?'Abgabeort':'Abgabeorte']].map(function(x){return '<div><b>'+esc(String(x[0]))+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div></div>';
 if(canEdit('bericht'))h+='<div class="rbQuick"><button type="button" data-review>Kennzahlen · Karte · Jahresvergleich · PDF</button></div>';
 h+='<div class="g2 brmeta"><div><label for="br-autor">Verfasst von</label><input id="br-autor" data-bf="autor" value="'+esc(b.autor)+'" placeholder="Name"></div><div><label for="br-datum">Datum</label><input type="date" id="br-datum" data-bf="datum" value="'+esc(b.datum)+'"></div></div>';
 h+='<nav class="rbnav" id="brnav" aria-label="Abschnitte">'+[['br-fazit','Fazit'],['br-gut','Gut'],['br-schlecht','Nicht so gut'],['br-vert','Verteilung'],['br-stat','Statistik'],['br-orga','Organisation'],['br-kont','Kontakte'],['br-ideen','Ausblick'],['br-exp','PDF']].map(function(x,i){return '<button type="button" data-brgo="'+x[0]+'"'+(i?'':' aria-current="true"')+'>'+x[1]+'</button>';}).join('')+'</nav>';
 h+='<section class="brsec" id="br-fazit">'+brSecHead('','doc','idot','Zusammenfassung','Wie war die Tour insgesamt? Ein paar Sätze für alle, die nicht dabei waren.')+'<textarea id="br-fazit-t" data-bf="fazit" rows="5" placeholder="Unser Konvoi ist am … gestartet …">'+esc(b.fazit)+'</textarea></section>';
 h+='<section class="brsec" id="br-gut">'+brSecHead('','thumbup','okdot','Was gut lief','Mit Enter kommt der nächste Punkt.')+brList('gut')+'</section>';
 h+='<section class="brsec" id="br-schlecht">'+brSecHead('','thumbdown','badot','Was nicht so gut lief','Damit es beim nächsten Mal besser wird.')+brList('schlecht')+'</section>';
 var tot={j:0,m:0,u:0};ab.forEach(function(a){var p=brPk(a.pk);tot.j+=p.j;tot.m+=p.m;tot.u+=p.u;});
 h+='<section class="brsec" id="br-vert">'+brSecHead('','gift','gdot','Verteilung',ab.length?'Aus den erfassten Abgaben übernommen. Ergänze, wie die Übergabe jeweils lief.':'Noch keine Abgaben erfasst.')
  +(ab.length?'<div class="brtot"><span><i class="sxd sx-j"></i>Jungen <b>'+tot.j+'</b></span><span><i class="sxd sx-m"></i>Mädchen <b>'+tot.m+'</b></span><span><i class="sxd sx-u"></i>Unisex <b>'+tot.u+'</b></span><span>Zusammen <b>'+(tot.j+tot.m+tot.u)+'</b>'+(st.ld?' von '+st.ld:'')+'</span></div>'
   +'<div class="brvlist">'+ab.map(function(a){var p=brPk(a.pk),L=a.lkw?lkwList().find(function(x){return lkwKey(x)===a.lkw;}):null;
    return '<div class="brv"><div class="brvh"><span class="stdot gdot">'+i2('pin')+'</span><span class="stt"><span class="stk">'+esc(dde(a.datum)||'Datum offen')+(L?' · '+esc(L.o.ruf||L.lab):'')+'</span><b class="stn'+(a.ort?'':' open')+'">'+esc(a.ort||'Ort offen')+'</b><span class="stm">'+esc([p.j?p.j+' Jungen':'',p.m?p.m+' Mädchen':'',p.u?p.u+' Unisex':''].filter(Boolean).join(' · ')||'Noch keine Päckchen eingetragen')+'</span></span><span class="gcnt"><b>'+(p.j+p.m+p.u)+'</b>Päckchen</span></div>'
     +'<textarea id="br-vn-'+a.id+'" data-vn="'+a.id+'" rows="2" placeholder="Wie lief die Übergabe? Einrichtung, Empfang, Besonderheiten …">'+esc(b.vnote[a.id]||'')+'</textarea></div>';}).join('')+'</div>'
   :'<button type="button" class="stadd" data-goto="ladeplan"><span class="stins">'+i2('gift')+'</span>Abgaben im Ladeplan erfassen</button>')
  +'<label for="br-vtext" style="margin-top:12px">Weitere Anmerkungen zur Verteilung</label><textarea id="br-vtext" data-bf="vtext" rows="3" placeholder="z. B. Verteilung in Schulen und Kindergärten, Mengen, was gefehlt hat …">'+esc(b.vtext)+'</textarea></section>';
 h+='<section class="brsec" id="br-stat">'+brSecHead('','chart','idot','Statistik','Automatisch aus Ladeliste, Abgaben, Strecke, Fahrzeugen und Tankprotokoll. Kommt so auch ins PDF.')+'<div id="brstatbody">'+brStatHtml()+'</div></section>';
 h+='<section class="brsec" id="br-orga">'+brSecHead('','star','mdot','Organisation','Tippe eine Bewertung an. Ein Kommentar ist freiwillig.')+'<div class="brorga">'+BR_ORGA.map(function(o){var v=b.orga[o[0]]||0;
   var oc=b.ocom[o[0]]||'';return '<div class="bro'+(v||oc?' rated':'')+'"><div class="brot"><b>'+esc(o[1])+'</b><span class="brrl" data-rl="'+o[0]+'">'+(v?BR_RATE[v]:'nicht bewertet')+'</span></div><div class="brst" role="radiogroup" aria-label="'+esc(o[1])+'">'+[1,2,3,4,5].map(function(n){return '<button type="button" role="radio" aria-checked="'+(v===n)+'" aria-label="'+n+' von 5: '+BR_RATE[n]+'" data-rate="'+o[0]+'" data-v="'+n+'" class="'+(n<=v?'on':'')+'">'+i2('star')+'</button>';}).join('')+'</div>'
    +'<input id="br-oc-'+o[0]+'" data-oc="'+o[0]+'" value="'+esc(oc)+'" placeholder="Kommentar (optional)" aria-label="Kommentar '+esc(o[1])+'"></div>';}).join('')+'</div>'
  +'<label for="br-otext" style="margin-top:12px">Allgemeines zur Organisation</label><textarea id="br-otext" data-bf="otext" rows="3" placeholder="Absprachen, Zuständigkeiten, Ablauf …">'+esc(b.otext)+'</textarea></section>';
 var orte=[];ab.forEach(function(a){if(a.ort&&orte.indexOf(a.ort)<0)orte.push(a.ort);});var kOrte=b.kontakte.map(function(c){return String(c.ort||'').toLowerCase();}),miss=orte.filter(function(o){return kOrte.indexOf(o.toLowerCase())<0;});
 var pk=(S.kontakte||[]).filter(function(k){return k&&k.name&&kKind(k)!=='notruf'&&!b.kontakte.some(function(c){return c.name===k.name;});});
 h+='<section class="brsec" id="br-kont">'+brSecHead('','phone','kdot','Kontakte vor Ort','Wer war Ansprechpartner, und wer aus dem Team hatte Kontakt?')
  +'<div id="brklist" class="brklist">'+b.kontakte.map(function(c){var p='br-k-'+c.id+'-';return '<div class="brkc" data-bk="'+c.id+'">'+brKHead(c)+'<div class="stbody"><div class="g2">'
   +[['name','Name'],['org','Einrichtung / Organisation'],['ort','Ort','brorte'],['funktion','Funktion'],['tel','Telefon'],['mail','E-Mail'],['wer','Kontakt hatte','brcrew']].map(function(f){return '<div><label for="'+p+f[0]+'">'+f[1]+'</label><input id="'+p+f[0]+'" data-kf="'+f[0]+'" value="'+esc(c[f[0]]||'')+'"'+(f[2]?' list="'+f[2]+'"':'')+(f[0]==='tel'?' type="tel"':f[0]==='mail'?' type="email"':'')+'></div>';}).join('')
   +'</div><label for="'+p+'notiz" style="margin-top:10px">Notiz</label><textarea id="'+p+'notiz" data-kf="notiz" rows="2" placeholder="Absprachen, Erreichbarkeit, Tipps fürs nächste Jahr …">'+esc(c.notiz||'')+'</textarea>'
   +'<div class="stact"><span class="sp"></span><button type="button" class="mini danger" data-brkdel="'+c.id+'">'+i2('trash')+'Löschen</button></div></div></div>';}).join('')+'</div>'
  +'<button type="button" class="stadd" id="brkadd"><span class="stins">+</span>Kontakt hinzufügen</button>'
  +(miss.length||pk.length?'<div class="bsug"><span class="small">Vorschläge:</span>'+miss.map(function(o){return '<button type="button" data-kort="'+esc(o)+'">+ Kontakt in '+esc(o)+'</button>';}).join('')+(pk.length?'<button type="button" data-kimp="1">'+pk.length+(pk.length===1?' Ansprechpartner':' Ansprechpartner')+' aus der Planung</button>':'')+'</div>':'')
  +'<datalist id="brorte">'+orte.concat(T().ziel.name?[T().ziel.name]:[]).map(function(o){return '<option value="'+esc(o)+'">';}).join('')+'</datalist><datalist id="brcrew">'+brCrew().map(function(o){return '<option value="'+esc(o)+'">';}).join('')+'</datalist></section>';
 h+='<section class="brsec" id="br-ideen">'+brSecHead('','bulb','idot','Ausblick und Ideen','Was nehmen wir mit ins nächste Jahr?')+brList('ideen')+'</section>';
 h+='<section class="brsec brexp" id="br-exp">'+brSecHead('','pdf','pdot','Als PDF exportieren','Mit Deckblatt, Kennzahlen, Verteilung, Statistik, Bewertung und Kontakten. Leere Abschnitte werden weggelassen.')
  +'<button type="button" class="primary wbtn big" id="brPdf">'+i2('download')+'Abschlussbericht als PDF</button><p id="brmsg" class="small" aria-live="polite"></p></section>';
 host.innerHTML=h;
}
function brListRedraw(k,focusId,end){var sec=document.querySelector('#br-'+k);if(!sec){drawBericht();return;}var tmp=document.createElement('div');tmp.innerHTML=brList(k);
 [].slice.call(sec.querySelectorAll('.blist,.baddl,.bsug')).forEach(function(n){n.remove();});while(tmp.firstChild)sec.appendChild(tmp.firstChild);
 if(focusId){var inp=$('bl-'+k+'-'+focusId);if(inp){inp.focus();if(end)try{inp.setSelectionRange(inp.value.length,inp.value.length);}catch(e){}}}}
function brAdd(k,t,after){var b=S.bericht,x={id:rid(),t:t||''},L=b[k],i=after?L.findIndex(function(y){return y.id===after;}):-1;if(i>=0)L.splice(i+1,0,x);else{var emp=!t&&L.length&&!L[L.length-1].t.trim();if(emp){brListRedraw(k,L[L.length-1].id);return;}L.push(x);}brT();brListRedraw(k,t?null:x.id);}
$('brbody').addEventListener('input',function(e){var t=e.target,b=S.bericht;
 if(t.dataset.bf!=null){b[t.dataset.bf]=t.value;brT();return;}
 if(t.dataset.vn){b.vnote[t.dataset.vn]=t.value;brT();return;}
 if(t.dataset.oc){b.ocom[t.dataset.oc]=t.value;brT();return;}
 if(t.dataset.blt!=null){var k=t.closest('[data-bl]').dataset.bl,x=b[k].find(function(y){return y.id===t.closest('[data-bi]').dataset.bi;});if(x){x.t=t.value;brT();}return;}
 if(t.dataset.kf){var c=b.kontakte.find(function(y){return y.id===t.closest('[data-bk]').dataset.bk;});if(!c)return;c[t.dataset.kf]=t.value;brT();var card=t.closest('.brkc'),hd=card.querySelector('.stl'),ch=hd.querySelector('.clchev'),tmp=document.createElement('div');tmp.innerHTML=brKHead(c);hd.innerHTML=tmp.firstChild.innerHTML;if(ch)hd.appendChild(ch);}});
$('brbody').addEventListener('keydown',function(e){var t=e.target;if(t.dataset.blt==null)return;var k=t.closest('[data-bl]').dataset.bl,id=t.closest('[data-bi]').dataset.bi,L=S.bericht[k];
 if(e.key==='Enter'){e.preventDefault();if(!t.value.trim())return;brAdd(k,'',id);}
 else if(e.key==='Backspace'&&!t.value){var i=L.findIndex(function(y){return y.id===id;});if(i<0)return;e.preventDefault();L.splice(i,1);brT();brListRedraw(k,i>0?L[i-1].id:(L[0]&&L[0].id),true);}});
$('brbody').addEventListener('click',function(e){var t=e.target.closest('button,a');if(!t)return;var b=S.bericht;
 if(t.dataset.bladd){brAdd(t.dataset.bladd);return;}
 if(t.dataset.blsug){brAdd(t.dataset.blsug,t.textContent);return;}
 if(t.dataset.bldel!=null){var k=t.closest('[data-bl]').dataset.bl,id=t.closest('[data-bi]').dataset.bi;b[k]=b[k].filter(function(y){return y.id!==id;});brT();brListRedraw(k);return;}
 if(t.dataset.rate){var v=+t.dataset.v;b.orga[t.dataset.rate]=b.orga[t.dataset.rate]===v?0:v;brT();var g=t.parentNode,cur=b.orga[t.dataset.rate]||0;g.querySelectorAll('button').forEach(function(x){var n=+x.dataset.v;x.classList.toggle('on',n<=cur);x.setAttribute('aria-checked',String(n===cur));});var rl=document.querySelector('[data-rl="'+t.dataset.rate+'"]');if(rl)rl.textContent=cur?BR_RATE[cur]:'nicht bewertet';if(cur)t.closest('.bro').classList.add('rated');return;}
 if(t.id==='brkadd'||t.dataset.kort!=null){var c={id:rid(),name:'',org:'',ort:t.dataset.kort||'',funktion:'',tel:'',mail:'',wer:'',notiz:''};b.kontakte.push(c);brT();drawBericht();var f=$('br-k-'+c.id+'-name');if(f){f.scrollIntoView({block:'center'});f.focus();}return;}
 if(t.dataset.kimp){(S.kontakte||[]).forEach(function(k){if(k&&k.name&&kKind(k)!=='notruf'&&!b.kontakte.some(function(c){return c.name===k.name;}))b.kontakte.push({id:rid(),name:k.name,org:'',ort:'',funktion:k.rolle||'',tel:k.tel||'',mail:'',wer:'',notiz:''});});brT();drawBericht();toast('Ansprechpartner übernommen. Ergänze Ort und wer Kontakt hatte.');return;}
 if(t.dataset.brkdel){b.kontakte=b.kontakte.filter(function(y){return y.id!==t.dataset.brkdel;});brT();drawBericht();return;}
 if(t.dataset.goto){openPanel(t.dataset.goto,true);return;}
 if(t.dataset.brgo){var el=$(t.dataset.brgo);if(el){var hh=($('apphead').offsetHeight||56)+(($('brnav')||{}).offsetHeight||40)+8;SCR.scrollTo({top:el.getBoundingClientRect().top+SCR.scrollTop-hh,behavior:'smooth'});}return;}
 if(t.id==='brPdf'){brExport();return;}});
SCR.addEventListener('scroll',function(){if(APP.pid!=='bericht')return;var n=$('brnav');if(!n)return;var bs=n.querySelectorAll('[data-brgo]'),hh=($('apphead').offsetHeight||56)+n.offsetHeight+20,act=null;
 bs.forEach(function(b){var el=$(b.dataset.brgo);if(el&&el.getBoundingClientRect().top-hh<=0)act=b;});if(!act)act=bs[0];if(SCR.clientHeight+SCR.scrollTop>=SCR.scrollHeight-4)act=bs[bs.length-1];
 bs.forEach(function(b){if(b===act)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 if(act&&n.scrollWidth>n.clientWidth){var r=act.getBoundingClientRect(),nr=n.getBoundingClientRect();if(r.left<nr.left||r.right>nr.right)n.scrollLeft+=r.left-nr.left-20;}},{passive:true});
function brMsg(h,cls){var m=$('brmsg');if(m){m.innerHTML=h;m.className='small'+(cls?' '+cls:'');}}
async function brExport(){var bt=$('brPdf');if(bt)bt.disabled=true;brMsg('PDF wird erstellt …');
 try{var bytes=await buildBerichtPdf(),blob=new Blob([bytes],{type:'application/pdf'});
  var fn='Abschlussbericht-'+((regionOf()||S.name||'Konvoi').replace(/[^\wäöüÄÖÜß-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')||'Konvoi')+(S.date?'-'+S.date.slice(0,4):'')+'.pdf';
  var dl=typeof dlP!=='undefined'&&dlP?await dlP:null;
  if(dl){try{await dl.save({filename:fn,data:blob});brMsg('<span class="ok">PDF gespeichert.</span>');}catch(e){var c=e&&e.code;brMsg(c==='declined'?'Speichern abgebrochen.':'Download ist in dieser Ansicht nicht möglich.');}}
  else{var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);brMsg('<span class="ok">PDF erstellt.</span> '+esc(fn)+' ('+Math.round(bytes.length/1024)+' KB)');}
 }catch(e){brMsg('PDF konnte nicht erstellt werden: '+esc(e.message||e),'err');}
 if(bt)bt.disabled=false;}
function pdfLink(P0,doc,pg,x,y,w,h,url){try{var ctx=doc.context,a=ctx.register(ctx.obj({Type:'Annot',Subtype:'Link',Rect:[x,y,x+w,y+h],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:P0.PDFString.of(url)}})),key=P0.PDFName.of('Annots'),ann=pg.node.lookup(key);if(ann&&ann.push)ann.push(a);else pg.node.set(key,ctx.obj([a]));}catch(e){}}
async function buildBerichtPdf(){
 try{await needLib('pdf');}catch(e){}var P0=window.PDFLib;if(!P0)throw new Error('Die PDF-Bibliothek konnte nicht geladen werden. Bitte Internetverbindung prüfen.');
 var b=brNorm(),st=brStats(),ab=brAbg(),doc=await P0.PDFDocument.create(),F=await doc.embedFont(P0.StandardFonts.Helvetica),B=await doc.embedFont(P0.StandardFonts.HelveticaBold);
 var W=595.28,H=841.89,MG=40,CW=W-2*MG,ink=P0.rgb(0.07,0.12,0.1),mute=P0.rgb(0.36,0.43,0.4),lineC=P0.rgb(0.82,0.86,0.84),soft=P0.rgb(0.94,0.96,0.95),white=P0.rgb(1,1,1),
  acc=P0.rgb(0.11,0.36,0.27),okC=P0.rgb(0.18,0.49,0.2),badC=P0.rgb(0.66,0.39,0),blueC=P0.rgb(0.11,0.31,0.54),redC=P0.rgb(0.7,0.15,0.12),gold=P0.rgb(0.93,0.66,0.1),page,y,first=null;
 var STAR='M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z';
 doc.setTitle(wa('Abschlussbericht '+tourLabel()));doc.setCreator('Roadbook Weihnachtspäckchenkonvoi');
 function np(){page=doc.addPage([W,H]);y=H-MG;if(!first)first=page;}
 function tx(s,x,yy,size,bold,col){var t=wa(s);if(t)page.drawText(t,{x:x,y:yy,size:size,font:bold?B:F,color:col||ink});}
 function wrap(s,w,size,font){s=wa(s);var out=[],ln='';s.split(' ').forEach(function(word){
  while(font.widthOfTextAtSize(word,size)>w&&word.length>1){var k=word.length;while(k>1&&font.widthOfTextAtSize(word.slice(0,k),size)>w)k--;if(ln){out.push(ln);ln='';}out.push(word.slice(0,k));word=word.slice(k);}
  var t=ln?ln+' '+word:word;if(font.widthOfTextAtSize(t,size)>w){out.push(ln);ln=word;}else ln=t;});if(ln)out.push(ln);return out.length?out:[''];}
 function need(h){if(y-h<MG+30)np();}
 function para(s,size,bold,col,indent,w){indent=indent||0;String(s||'').split(/\n/).forEach(function(pp){if(!pp.trim()){y-=size*0.6;return;}wrap(pp,(w||CW)-indent,size,bold?B:F).forEach(function(l){need(size+5);tx(l,MG+indent,y-size,size,bold,col);y-=size+4.5;});});}
 var KC={doc:doc,P0:P0,F:F,B:B,W:W,H:H,MG:MG,CW:CW,ink:ink,mute:mute,lineC:lineC,np:function(){np();},tx:tx,wrap:wrap,need:need,para:para,get page(){return page;},get y(){return y;},set y(v){y=v;}},K=ixKit(KC);
 /* Abschnittstitel wie im Roadbook: grüner Kreis mit Symbol, Titel, grüne Linie. mf = Platz für den ersten Inhalt, damit kein Titel allein am Seitenende steht */
 function sec(title,col,sub,ico,mf){need(56+(mf||60));if(y<H-MG-60)y-=18;var cy=y-14;page.drawCircle({x:MG+14,y:cy,size:14,color:acc});K.icon(ico||ixIco(title),MG+6,cy+8,16,white,2.2);tx(title,MG+38,cy-6,16,true);
  page.drawLine({start:{x:MG,y:cy-20},end:{x:MG+CW,y:cy-20},thickness:1.2,color:acc});y=cy-30;if(sub){wrap(sub,CW,9,F).forEach(function(l){tx(l,MG,y-9,9,false,mute);y-=13;});y-=4;}}
 function band(title,sub){page.drawRectangle({x:0,y:H-74,width:W,height:74,color:acc});tx(title,MG,H-50,24,true,white);if(sub)tx(wrap(sub,CW,10,F)[0],MG,H-66,10,false,white);y=H-92;}
 /* Fließtext: Blocksatz, 1,5-zeilig */
 function jpara(s,size,col){size=size||10.5;var lh=size*1.725;String(s||'').split(/\n+/).forEach(function(pp){pp=pp.trim();if(!pp)return;var ls=wrap(pp,CW,size,F);
  ls.forEach(function(l,i){need(lh);var ws=l.split(' ').filter(Boolean),last=i===ls.length-1;
   if(last||ws.length<2){tx(l,MG,y-size,size,false,col);}else{var sw=ws.reduce(function(a,w){return a+F.widthOfTextAtSize(w,size);},0),gap=(CW-sw)/(ws.length-1);
    if(gap>size*1.6)tx(l,MG,y-size,size,false,col);else{var x=MG;ws.forEach(function(w){tx(w,x,y-size,size,false,col);x+=F.widthOfTextAtSize(w,size)+gap;});}}
   y-=lh;});y-=lh*0.35;});}
 function bullets(L,col){L.filter(function(x){return x.t.trim();}).forEach(function(x){var ls=wrap(x.t,CW-16,10.5,F);need(ls.length*15+4);page.drawCircle({x:MG+4,y:y-7.5,size:2.2,color:acc});ls.forEach(function(l){tx(l,MG+14,y-11,10.5,false);y-=15;});y-=3;});}
 function stars(x,yy,v,sz){for(var i=1;i<=5;i++)page.drawSvgPath(STAR,{x:x+(i-1)*(sz+3),y:yy,scale:sz/24,color:i<=v?gold:lineC,borderWidth:0});}
 /* Deckblatt */
 var RG=REGIONS[regionOf()]||REG_NEUTRAL,yr=String(S.date||'').slice(0,4)||String(new Date().getFullYear());
 try{var cvb=document.createElement('canvas');cvb.width=1050;cvb.height=1485;await drawCover(cvb,false);var cim=await doc.embedJpg(cvb.toDataURL('image/jpeg',0.72));np();page.drawImage(cim,{x:0,y:0,width:W,height:H});}
 catch(e){np();page.drawRectangle({x:0,y:0,width:W,height:H,color:acc});}
 page.drawText(wa('WEIHNACHTSPÄCKCHENKONVOI '+yr),{x:MG+2,y:H-118,size:11,font:B,color:white,opacity:0.9});
 var ts=60;while(B.widthOfTextAtSize('ABSCHLUSSBERICHT',ts)>CW&&ts>24)ts-=2;page.drawText('ABSCHLUSSBERICHT',{x:MG,y:H-176,size:ts,font:B,color:white});
 var fl=RG.flag,fw=150/fl.length;fl.forEach(function(c,i){page.drawRectangle({x:MG+2+i*fw,y:H-198,width:fw,height:5,color:hexRgb(P0,c)});});
 var sub=regionSub(),ss=30;if(sub){while(B.widthOfTextAtSize(wa(sub),ss)>CW&&ss>16)ss-=2;page.drawText(wa(sub),{x:MG,y:H-240,size:ss,font:B,color:white});}
 if(LOGO){try{var lg0=await doc.embedPng(LOGO),lh0=66,lw0=lh0*lg0.width/lg0.height;page.drawImage(lg0,{x:W-MG-lw0,y:H-MG-lh0,width:lw0,height:lh0});}catch(e){}}
 var cl1=st.von?dde(st.von)+(st.bis&&st.bis!==st.von?' bis '+dde(st.bis):''):'',cl2=[b.autor?'Verfasst von '+b.autor:'',b.datum?dde(b.datum):''].filter(Boolean).join(', ');
 if(cl1)page.drawText(wa(cl1),{x:MG+2,y:78,size:12,font:B,color:white});if(cl2)page.drawText(wa(cl2),{x:MG+2,y:60,size:10.5,font:F,color:white,opacity:0.92});
 var cover=page;
 /* Kennzahlen */
 var SD=brStatData(),hasStat=!!(SD.ab||SD.ld||SD.km||SD.tank.length||SD.mf);
 np();band('Abschlussbericht',[tourLabel()||'Weihnachtspäckchenkonvoi',b.autor?'verfasst von '+b.autor:'',b.datum?dde(b.datum):''].filter(Boolean).join('  ·  '));
 var KZ=[[kmf(st.km),'gefahren'],[String(st.tage||'–'),st.tage===1?'Tag unterwegs':'Tage unterwegs'],[String(st.fz),st.fz===1?'Fahrzeug':'Fahrzeuge'],[String(st.pers),'Personen im Team'],[String(st.ab),'Päckchen verteilt'+(st.ld?' (von '+st.ld+')':'')],[String(st.orte),st.orte===1?'Abgabeort':'Abgabeorte']];
 KZ=hasStat?[]:KZ.filter(function(k){return k[0]&&k[0]!=='0'&&k[0]!=='–'&&k[0]!=='0 km';});var kw=(CW-2*10)/3,kh=58;KZ.forEach(function(k,i){var cx=MG+(i%3)*(kw+10),cy=y-Math.floor(i/3)*(kh+10);page.drawRectangle({x:cx,y:cy-kh,width:kw,height:kh,color:soft});page.drawRectangle({x:cx,y:cy-kh,width:3,height:kh,color:acc});tx(k[0],cx+12,cy-28,19,true);tx(k[1],cx+12,cy-46,9,false,mute);});
 y-=Math.ceil(KZ.length/3)*(kh+10)+(KZ.length?4:0);
 if(b.fazit.trim()){sec('Zusammenfassung',acc,'','doc',40);jpara(b.fazit,10.5,ink);}
 /* Was gut lief / was nicht: Gegenüberstellung in zwei Karten */
 var GU=b.gut.filter(function(x){return x.t.trim();}),SC=b.schlecht.filter(function(x){return x.t.trim();});
 if(GU.length||SC.length){var cw3=(CW-12)/2,mk=function(L){return L.map(function(x){return wrap(x.t,cw3-34,9.5,F);});},GL=mk(GU),SL=mk(SC),hh2=function(L){return L.reduce(function(a,l){return a+l.length*13+5;},0);},ch2=Math.max(hh2(GL),hh2(SL))+48;
  sec('Rückblick',acc,'','star',Math.min(ch2,300));
  if(GU.length&&SC.length&&ch2<H-2*MG-120){need(ch2);var top=y;[[GU,GL,'Was gut lief',K.MINT,okC,'M5 12l5 5 9-10'],[SC,SL,'Was nicht so gut lief',K.AMB,badC,'M12 4v10M12 18.5v.01']].forEach(function(c,i){var x=MG+i*(cw3+12);K.rr(x,top-ch2,cw3,ch2,8,c[3]);
    page.drawCircle({x:x+20,y:top-20,size:10,color:c[4]});page.drawSvgPath(c[5],{x:x+20-7,y:top-20+7,scale:14/24,borderColor:white,borderWidth:3});tx(c[2],x+38,top-24,11,true,c[4]);
    var yy=top-46;c[1].forEach(function(ls){page.drawCircle({x:x+22,y:yy+3.3,size:2.2,color:c[4]});ls.forEach(function(l){tx(l,x+32,yy,9.5,false);yy-=13;});yy-=5;});});y=top-ch2-6;}
  else{if(GU.length){K.sub('Was gut lief');bullets(b.gut,okC);}if(SC.length){K.sub('Was nicht so gut lief');bullets(b.schlecht,badC);}}}
 try{brPkPdf({P0:P0,K:K,sec:sec,need:need,tx:tx,MG:MG,CW:CW,F:F,B:B,ink:ink,mute:mute,soft:soft,acc:acc,lineC:lineC,get page(){return page;},get y(){return y;},set y(v){y=v;}});}catch(e){console.warn(e);}
 if(ab.length||b.vtext.trim()){var tot={j:0,m:0,u:0};ab.forEach(function(a){var p=brPk(a.pk);tot.j+=p.j;tot.m+=p.m;tot.u+=p.u;});
  sec('Verteilung',redC,ab.length?(tot.j+tot.m+tot.u)+' Päckchen an '+st.orte+(st.orte===1?' Ort':' Orten')+' · Jungen '+tot.j+' · Mädchen '+tot.m+' · Unisex '+tot.u:'','gift',90);
  if(ab.length){var cols=[{t:'Datum',w:62},{t:'Ort',w:160},{t:'Fahrzeug',w:80},{t:'Jungen',w:48},{t:'Mädchen',w:52},{t:'Unisex',w:44},{t:'Summe',w:CW-469}];
   var hdr=function(){need(26);page.drawRectangle({x:MG,y:y-18,width:CW,height:18,color:soft});var x=MG;cols.forEach(function(c){tx(c.t,x+5,y-12.5,8,true,mute);x+=c.w;});y-=22;};hdr();
   ab.forEach(function(a){var p=brPk(a.pk),L=a.lkw?lkwList().find(function(x){return lkwKey(x)===a.lkw;}):null,cells=[dde(a.datum)||'–',a.ort||'–',L?(L.o.ruf||L.lab):'–',String(p.j),String(p.m),String(p.u),String(p.j+p.m+p.u)];
    var ls=wrap(cells[1],cols[1].w-10,9.5,B),rh=Math.max(1,ls.length)*12+8;if(y-rh<MG+30){np();hdr();}var x=MG;
    cells.forEach(function(c,ci){if(ci===1)ls.forEach(function(l,li){tx(l,x+5,y-11-li*12,9.5,true);});else tx(c,x+5,y-11,9.5,ci===6);x+=cols[ci].w;});y-=rh;page.drawLine({start:{x:MG,y:y+3},end:{x:MG+CW,y:y+3},thickness:0.5,color:lineC});});
   y-=8;ab.forEach(function(a){var n=String(b.vnote[a.id]||'').trim();if(!n)return;need(44);tx((a.ort||'Abgabe')+(a.datum?', '+dde(a.datum):''),MG,y-10,10,true,acc);y-=16;jpara(n,10,ink);});}
  if(b.vtext.trim()){y-=4;jpara(b.vtext,10.5,ink);}}
 if(hasStat){if(y<MG+30+H*0.5){np();band('Statistik','Die Tour in Zahlen  ·  '+(tourLabel()||'Weihnachtspäckchenkonvoi'));}else sec('Statistik',acc,'Die Tour in Zahlen','chart',160);
  var sxc={j:hexRgb(P0,'#2f6fd6'),m:hexRgb(P0,'#f08cb8'),u:hexRgb(P0,'#f39a2b')},nf=function(v){return Math.round(v).toLocaleString('de-DE');};
  var sub=function(t,ico,mf){need(40+(mf||40));y-=8;K.icon(ico||ixIco(t),MG,y-1,14,acc,2.2);tx(t,MG+20,y-12,12,true,acc);y-=24;};
  var cut=function(s,w,sz,f){s=wa(s);f=f||F;while(s&&f.widthOfTextAtSize(s,sz)>w)s=s.slice(0,-1);return s;};
  var hbar=function(lab,v,mx,col,note){need(20);tx(cut(lab,150,9.5,B),MG,y-11,9.5,true);var bw=CW-160-60;page.drawRectangle({x:MG+160,y:y-13,width:bw,height:11,color:soft});if(v>0)page.drawRectangle({x:MG+160,y:y-13,width:Math.max(2,bw*v/mx),height:11,color:col});var t=note||nf(v);tx(t,MG+CW-F.widthOfTextAtSize(wa(t),9.5),y-11,9.5,false);y-=19;};
  var KP=[[SD.ab?nf(SD.ab):'',SD.ld?'von '+nf(SD.ld)+' verteilt':'Päckchen verteilt'],[SD.orte.length?String(SD.orte.length):'',SD.orte.length===1?'Abgabeort':'Abgabeorte'],[SD.km?kmf(SD.km):'','gefahren'],[SD.tage?String(SD.tage):'','Tage unterwegs'],[SD.ab&&SD.pers?nf(SD.ab/SD.pers):'','Päckchen je Person'],[SD.ab&&SD.km?nf(SD.ab/SD.km*100):'','Päckchen je 100 km'],[SD.naechte?String(SD.naechte):'',SD.naechte===1?'Übernachtung':'Übernachtungen'],[SD.pers?String(SD.pers):'','Personen']].filter(function(k){return k[0];});
  var kw=(CW-3*8)/4,kh=46;KP.forEach(function(k,i){var cx=MG+(i%4)*(kw+8),cy=y-Math.floor(i/4)*(kh+8);page.drawRectangle({x:cx,y:cy-kh,width:kw,height:kh,color:soft});var ks=17;while(B.widthOfTextAtSize(wa(k[0]),ks)>kw-14&&ks>9)ks--;tx(k[0],cx+9,cy-21,ks,true,acc);tx(cut(k[1],kw-14,8),cx+9,cy-36,8,false,mute);});
  y-=Math.ceil(KP.length/4)*(kh+8)+6;
  if(SD.ld||SD.ab){sub('Päckchen','gift',110);need(120);var r=44,cx=MG+r+10,cy=y-r-6,pp=SD.ld?Math.min(1,SD.ab/SD.ld):1;
   page.drawCircle({x:cx,y:cy,size:r,borderColor:soft,borderWidth:15});
   if(pp>=0.999)page.drawCircle({x:cx,y:cy,size:r,borderColor:acc,borderWidth:15});else if(pp>0){var a=pp*2*Math.PI;page.drawSvgPath('M 0 '+(-r)+' A '+r+' '+r+' 0 '+(pp>0.5?1:0)+' 1 '+(r*Math.sin(a)).toFixed(2)+' '+(-r*Math.cos(a)).toFixed(2),{x:cx,y:cy,borderColor:acc,borderWidth:15});}
   var pt=brPct(SD.ab,SD.ld||SD.ab)+' %';tx(pt,cx-B.widthOfTextAtSize(pt,16)/2,cy-2,16,true);tx('verteilt',cx-F.widthOfTextAtSize('verteilt',8)/2,cy-14,8,false,mute);
   var lx=MG+130,ly=y-20;[[acc,'verteilt',SD.ab]].concat(SD.ld?[[soft,'noch an Bord',Math.max(0,SD.ld-SD.ab)],[lineC,'geladen',SD.ld]]:[]).forEach(function(l){page.drawRectangle({x:lx,y:ly-1,width:10,height:10,color:l[0]});tx(l[1],lx+16,ly,10,false);tx(nf(l[2]),lx+120,ly,10,true);ly-=18;});
   if(SD.ab){var sx2=MG+CW-170,sy=y-20;tx('Aufteilung',sx2,sy+14,8.5,true,mute);SD.sex.forEach(function(x){page.drawRectangle({x:sx2,y:sy-1,width:10,height:10,color:sxc[x.k]});tx(x.l,sx2+16,sy,10,false);var p=brPct(x.n,SD.ab)+' %';tx(p,sx2+150-B.widthOfTextAtSize(p,10),sy,10,true);sy-=18;});}
   y-=2*r+22;}
  if(SD.ab){sub('Nach Altersgruppe','people',70);var mx=Math.max.apply(null,SD.age.map(function(a){return a.t;}))||1,bw=CW-160-60;
   SD.age.forEach(function(a){need(22);tx(a.l,MG,y-11,9.5,true);tx(a.r,MG+90,y-11,8.5,false,mute);var x=MG+160;page.drawRectangle({x:x,y:y-13,width:bw,height:12,color:soft});SX.forEach(function(s){var v=a[s[0]];if(!v)return;var w=bw*v/mx;page.drawRectangle({x:x,y:y-13,width:w,height:12,color:sxc[s[0]]});x+=w;});var t=nf(a.t);tx(t,MG+CW-B.widthOfTextAtSize(t,9.5),y-11,9.5,true);y-=21;});
   var lx2=MG+160;SX.forEach(function(s){page.drawRectangle({x:lx2,y:y-9,width:8,height:8,color:sxc[s[0]]});tx(s[1],lx2+12,y-8,8.5,false,mute);lx2+=80;});y-=16;}
  if(SD.days.length){sub('Verteilt je Tag','chart',130);var md=Math.max.apply(null,SD.days.map(function(x){return x.n;}))||1,ch=90,n=SD.days.length,cw=Math.min(54,(CW-10)/n-8);need(ch+48);y-=14;
   SD.days.forEach(function(x,i){var bx=MG+i*(cw+8),bh=Math.max(3,ch*x.n/md);page.drawRectangle({x:bx,y:y-ch-6,width:cw,height:bh,color:acc});var t=nf(x.n);tx(t,bx+cw/2-F.widthOfTextAtSize(t,8.5)/2,y-ch-6+bh+3,8.5,true);var dl=dsh(x.d);tx(dl,bx+cw/2-F.widthOfTextAtSize(dl,8)/2,y-ch-18,8,false,mute);});y-=ch+28;}
  if(SD.orte.length){sub('Abgabeorte'+(SD.orte.length>10?' (Top 10 von '+SD.orte.length+')':''),'pin',60);var mo=SD.orte[0].n||1;SD.orte.slice(0,10).forEach(function(x,i){hbar(x.o,x.n,mo,i?acc:redC);});}
  if(SD.lkw.length){sub('Je Lkw','truck',40);SD.lkw.forEach(function(x){need(32);tx(cut(x.n,200,9.5,B),MG,y-11,9.5,true);var t=nf(x.a)+' verteilt · '+nf(x.l)+' geladen'+(x.p?' auf '+x.p+' Paletten':'');tx(t,MG+CW-F.widthOfTextAtSize(wa(t),9),y-11,9,false,mute);var mx2=Math.max(x.l,x.a)||1;page.drawRectangle({x:MG,y:y-25,width:CW,height:9,color:soft});if(x.a)page.drawRectangle({x:MG,y:y-25,width:CW*x.a/mx2,height:9,color:acc});y-=33;});}
  var rv=[[SD.hin.km?kmf(SD.hin.km):'','Hinfahrt'],[SD.hin.h?hm(SD.hin.h):'','Fahrzeit hin'],[SD.rk.km?kmf(SD.rk.km):'','Rückfahrt'],[SD.rk.h?hm(SD.rk.h):'','Fahrzeit zurück'],[SD.stops?String(SD.stops):'','Stopps'],[SD.unterk?String(SD.unterk):'','Unterkünfte'],[SD.naechte?String(SD.naechte):'','Nächte']].filter(function(x){return x[0];});
  if(rv.length){sub('Strecke und Übernachtung','route',50);need(44);var rw=(CW-(rv.length-1)*6)/rv.length;rv.forEach(function(x,i){var rx=MG+i*(rw+6);page.drawRectangle({x:rx,y:y-38,width:rw,height:38,color:soft});var s=13;while(B.widthOfTextAtSize(wa(x[0]),s)>rw-10&&s>8)s--;tx(x[0],rx+6,y-17,s,true);tx(cut(x[1],rw-10,7.5),rx+6,y-31,7.5,false,mute);});y-=48;}
  var fzt=[['pkw','Pkw'],['lkw','Lkw'],['bus','Reisebusse']].filter(function(t){return SD.fz[t[0]];});
  if(fzt.length||SD.mf){sub('Team und Fahrzeuge','people',30);need(24);tx([fzt.map(function(t){return SD.fz[t[0]]+' '+t[1];}).join(' · '),SD.pers?SD.pers+' Personen':'',SD.clubs?SD.clubs+(SD.clubs===1?' Club':' Clubs'):'',SD.freunde?SD.freunde+(SD.freunde===1?' Freund':' Freunde')+' des WPK':''].filter(Boolean).join('   ·   '),MG,y-11,10,false);y-=22;
   if(SD.fn&&SD.fn.length){var mf=SD.fn[0].n||1;SD.fn.slice(0,6).forEach(function(x){hbar(x.l,x.n,mf,blueC);});}}
  if(SD.tank.length){sub('Tankprotokoll (Liter, ohne Kosten)','truck',40);var tc=[{t:'Fahrzeug',w:150},{t:'Diesel',w:70},{t:'Benzin',w:70},{t:'AdBlue',w:70},{t:'km',w:70},{t:'l/100 km',w:CW-430}];need(24);page.drawRectangle({x:MG,y:y-18,width:CW,height:18,color:soft});var x0=MG;tc.forEach(function(c){tx(c.t,x0+5,y-12.5,8,true,mute);x0+=c.w;});y-=22;
   SD.tank.forEach(function(r){need(16);var f=function(v){return v?nf(v):'–';},cells=[r.n,f(r.D),f(r.B),f(r.A),f(r.km),r.v?r.v.toLocaleString('de-DE',{maximumFractionDigits:1}):'–'],xx=MG;cells.forEach(function(c,i){tx(i?c:cut(c,tc[0].w-10,9.5,B),xx+5,y-10,9.5,!i);xx+=tc[i].w;});y-=15;page.drawLine({start:{x:MG,y:y+2},end:{x:MG+CW,y:y+2},thickness:0.4,color:lineC});});y-=6;}
 }
 var rated=BR_ORGA.filter(function(o){return b.orga[o[0]]||String(b.ocom[o[0]]||'').trim();});
 if(rated.length||b.otext.trim()){sec('Organisation',gold,SD.orgaN?'Im Schnitt '+SD.orga.toLocaleString('de-DE',{maximumFractionDigits:1})+' von 5 Sternen · '+SD.orgaN+' von '+BR_ORGA.length+' Bereichen bewertet':'','star',50);
  rated.forEach(function(o){var v=b.orga[o[0]]||0,c=String(b.ocom[o[0]]||'').trim(),cl=c?wrap(c,CW-210,9.5,F):[];need(22+cl.length*12);tx(o[1],MG,y-12,10.5,true);if(v){stars(MG+CW-170,y-1,v,13);tx(BR_RATE[v],MG+CW-170+5*16+6,y-12,9,false,mute);}else tx('nicht bewertet',MG+CW-170,y-12,9,false,mute);
   y-=18;cl.forEach(function(l){tx(l,MG,y-9,9.5,false,mute);y-=12;});y-=4;page.drawLine({start:{x:MG,y:y},end:{x:MG+CW,y:y},thickness:0.4,color:lineC});y-=6;});
  if(b.otext.trim()){y-=6;jpara(b.otext,10.5,ink);}}
 if(b.kontakte.length){sec('Kontakte vor Ort',blueC,'','phone',110);var cw2=(CW-12)/2,col=0,rowTop=y,rowH=0;
  b.kontakte.forEach(function(c){var lines=[];if(c.name&&c.org)lines.push({t:c.org,b:true});lines.push({t:[c.funktion,c.ort].filter(Boolean).join(' · ')});if(c.tel)lines.push({t:'Tel. '+c.tel,tel:telIntl(c.tel,CC[regionOf()])});if(c.mail)lines.push({t:c.mail});if(c.wer)lines.push({t:'Kontakt hatte: '+c.wer,c:blueC});
   var body=[];lines.forEach(function(l){if(l.t)wrap(l.t,cw2-22,9,l.b?B:F).forEach(function(w){body.push({t:w,b:l.b,c:l.c,tel:l.tel});});});var nl=c.notiz?wrap(c.notiz,cw2-22,8.5,F):[];
   var hh=20+body.length*11.5+(nl.length?6+nl.length*10.5:0)+10;
   if(col===0){if(y-hh<MG+30){np();}rowTop=y;rowH=0;}
   var x=MG+col*(cw2+12),yy=rowTop;K.rr(x,yy-hh,cw2,hh,8,K.MINT);page.drawRectangle({x:x,y:yy-hh+8,width:3,height:hh-16,color:acc});
   tx(c.name||c.org||'Kontakt',x+12,yy-16,11,true);var ly=yy-30;body.forEach(function(l){tx(l.t,x+12,ly,9,l.b,l.c||ink);if(l.tel)pdfLink(P0,doc,page,x+12,ly-3,cw2-24,12,'tel:'+l.tel);ly-=11.5;});if(nl.length){ly-=4;nl.forEach(function(l){tx(l,x+12,ly,8.5,false,mute);ly-=10.5;});}
   rowH=Math.max(rowH,hh);if(col===1){col=0;y=rowTop-rowH-10;}else col=1;});
  if(col===1)y=rowTop-rowH-10;}
 var JV=jvRows();if(JV.length>1){sec('Jahresvergleich',acc,'Päckchen, Strecke und Team im Vergleich zu früheren Jahren','chart',60);var jnf=function(v){return v?Math.round(v).toLocaleString('de-DE'):'–';},jm=Math.max.apply(null,JV.map(function(r){return r.pk;}))||1,jbw=CW-230;JV.forEach(function(r){need(22);tx(String(r.y),MG,y-11,10,true);page.drawRectangle({x:MG+50,y:y-13,width:jbw,height:12,color:soft});if(r.pk>0)page.drawRectangle({x:MG+50,y:y-13,width:Math.max(2,jbw*r.pk/jm),height:12,color:r.cur?redC:acc});var jt=jnf(r.pk)+' Päckchen';tx(jt,MG+CW-B.widthOfTextAtSize(wa(jt),9.5),y-11,9.5,true);y-=16;tx([r.km?jnf(r.km)+' km':'',r.fz?r.fz+' Fahrzeuge':'',r.mf?r.mf+' Personen':'',r.tage?r.tage+' Tage':''].filter(Boolean).join(' · '),MG+50,y-9,8.5,false,mute);y-=16;});}
 var FP=[];try{FP=await fotoPdfList();}catch(e){}if(FP.length){sec('Fotos der Abgaben',acc,'','camera',200);var fw=(CW-12)/2,fh=fw*0.75,fc=0,frow=0;for(var fi=0;fi<FP.length;fi++){var fx=FP[fi],im=null;try{im=await doc.embedJpg(fx.b);}catch(e){continue;}if(fc===0){need(fh+26);frow=y;}var sc=Math.min(fw/im.width,fh/im.height),iw=im.width*sc,ih=im.height*sc,x0=MG+fc*(fw+12);page.drawRectangle({x:x0,y:frow-fh,width:fw,height:fh,color:soft});page.drawImage(im,{x:x0+(fw-iw)/2,y:frow-fh+(fh-ih)/2,width:iw,height:ih});tx((fx.a.ort||'Abgabe')+(fx.a.datum?', '+dde(fx.a.datum):''),x0,frow-fh-12,8.5,false,mute);if(fc===1){fc=0;y=frow-fh-24;}else fc=1;}if(fc===1)y=frow-fh-24;}
 if(b.ideen.some(function(x){return x.t.trim();})){sec('Ausblick und Ideen',acc,'','bulb',40);bullets(b.ideen,acc);}
 var pages=doc.getPages(),n=pages.length;pages.forEach(function(pg,i){if(pg===cover)return;var t=wa('Abschlussbericht · '+(tourLabel()||'Weihnachtspäckchenkonvoi')),s='Seite '+(i+1)+' von '+n;pg.drawText(t,{x:MG,y:22,size:8,font:F,color:mute});pg.drawText(s,{x:W-MG-F.widthOfTextAtSize(s,8),y:22,size:8,font:F,color:mute});});
 return await doc.save();
}

/* ---------- Abgabe per Sprache ---------- */
var VZ={null:0,eins:1,ein:1,eine:1,einen:1,einem:1,einer:1,zwei:2,zwo:2,drei:3,vier:4,'fünf':5,sechs:6,sieben:7,acht:8,neun:9,zehn:10,elf:11,'zwölf':12,dreizehn:13,vierzehn:14,'fünfzehn':15,sechzehn:16,siebzehn:17,achtzehn:18,neunzehn:19,zwanzig:20,'dreißig':30,vierzig:40,'fünfzig':50,sechzig:60,siebzig:70,achtzig:80,neunzig:90,hundert:100,einhundert:100};
function vNum(w){if(VZ[w]!=null)return VZ[w];var m=w.match(/^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/);if(m)return VZ[m[1]==='ein'?'eins':m[1]]+VZ[m[2]];return null;}
function vNorm(t){t=' '+String(t||'').toLowerCase().replace(/[.!?;:]/g,' , ').replace(/(\d)x\b/g,'$1 mal ').replace(/\bx\s*(?=\d)/g,'')+' ';
 t=t.replace(/\b([a-zäöüß]+?)mal\b/g,function(a,w){var n=vNum(w);return n!=null?' '+n+' mal ':a;});
 t=t.replace(/[a-zäöüß]+/g,function(w){var n=vNum(w);return n!=null?String(n):w;});
 t=t.replace(/(\d+)\s*(bis|-|–)\s*(\d+)\s*(jahre?n?)?/g,function(a,x,y,z){x=+x;z=+z;return x<=5&&z<=7?' kindergarten ':x>=7&&z<=10?' grundschule ':x>=10&&z<=16?' teenager ':a;});
 return t.replace(/\s+/g,' ');}
var V_AGE=[['k',/kinder ?garten|kiga|kita|kleinkind|kleine?n? kinder|vorschul/],['g',/grund ?schul|grundschüler|schulkind|\bschule\b/],['t',/teenager|teen|jugendlich|ältere?n?|große?n? kinder/]];
var V_SEX=[['m',/mädchen|mädels|girls?\b|weiblich/],['j',/jungen|jungs|junge\b|buben|boys?\b|männlich/],['u',/unisex|neutral|gemischt|für beide|egal/]];
function vParse(text){var t=vNorm(text),r={platz:null,lkw:null,items:{},parts:[],unclear:[]};
 var pm=t.match(/(?:paletten ?(?:stell)?platz|stell ?platz|palette|platz|stellplatz)\s*(?:nummer|nr)?\s*(\d+)/);if(pm){r.platz=+pm[1];t=t.replace(pm[0],' ');}
 var lm=t.match(/(?:lkw|lastwagen|laster|lastkraftwagen|truck)\s*(?:nummer|nr)?\s*(\d+)/);if(lm){r.lkw=+lm[1];t=t.replace(lm[0],' ');}
 else lkwList().forEach(function(x){var rn=String(x.o.ruf||'').toLowerCase().trim();if(rn&&r.lkw==null&&t.indexOf(rn)>=0){r.lkw=x.i+1;t=t.replace(rn,' ');}});
 var lastSex=null,lastAge=null;
 t.split(/\bund\b|,|\bsowie\b|\baußerdem\b|\bplus\b|\bdazu\b/).forEach(function(seg){seg=seg.trim();if(!seg)return;
  var a=null,x=null;V_AGE.forEach(function(v){if(!a&&v[1].test(seg))a=v[0];});V_SEX.forEach(function(v){if(!x&&v[1].test(seg))x=v[0];});
  var nm=seg.match(/(\d+)/),n=nm?+nm[1]:null;
  if(!a&&!x){if(n!=null&&/päckchen|stück|pakete?|kartons?/.test(seg))r.unclear.push(seg);return;}
  if(!a)a=lastAge;if(!x)x=lastSex;
  if(n==null)n=1;
  if(!a||!x){r.unclear.push(seg);return;}
  lastAge=a;lastSex=x;var k=x+a;r.items[k]=(r.items[k]||0)+n;});
 return r;}
function vLabel(k){var x=SX.find(function(v){return v[0]===k[0];}),a=AG.find(function(v){return v[0]===k[1];});return (a?a[1].split(' ')[0]:'')+' '+(x?x[1]:'');}
var VS={rec:null,on:false,res:null,txt:''};
function vSR(){return window.SpeechRecognition||window.webkitSpeechRecognition||null;}
function vOpen(){var L=lkwList();
 var last=S.abgaben[S.abgaben.length-1]||null,ort=(last&&last.ort)||T().ziel.name||'',defL=selL||(last&&last.lkw)||(L[0]?lkwKey(L[0]):'');
 var bg=document.createElement('div');bg.className='sheetbg';bg.id='vsheetbg';
 bg.innerHTML='<div class="sheet vsheet" role="dialog" aria-modal="true" aria-labelledby="vsh"><div class="shh"><b id="vsh">Abgabe per Sprache</b><button type="button" class="mini" data-vx>Schließen</button></div>'
  +(vSR()?'<button type="button" class="vmic" id="vmic" aria-label="Sprechen">'+i2('mic')+'</button><p class="vstat" id="vstat" aria-live="polite">Tippe aufs Mikrofon und sprich.</p>'
   :'<p class="small vnosr">Dieser Browser kann nicht selbst zuhören. Tippe ins Feld und nutze das Mikrofon deiner Tastatur zum Diktieren.</p>')
  +'<label for="vtxt">Gesagt</label><textarea id="vtxt" rows="2" placeholder="z. B. Von Platz 11 fünfmal Kindergarten Mädchen und dreimal Grundschule Jungen"></textarea>'
  +'<div id="vprev"></div>'
  +'<div class="g2 vsrc"><div><label for="vlkw">Lkw</label><select id="vlkw">'+(L.length?L.map(function(x){return '<option value="'+lkwKey(x)+'"'+(lkwKey(x)===defL?' selected':'')+'>'+esc(lkwName(x))+'</option>';}).join(''):'<option value="">kein Lkw angelegt</option>')+'</select></div><div><label for="vplatz">Stellplatz</label><input id="vplatz" type="number" min="1" max="'+PL+'" inputmode="numeric"></div></div>'
  +'<label for="vort" style="margin-top:8px">Ort der Abgabe</label><input id="vort" list="ortliste" value="'+esc(ort)+'">'
  +'<div class="vbtns"><button type="button" id="vagain">'+i2('mic')+'Neu</button><button type="button" class="primary" id="vok" disabled>Übernehmen</button></div>'
  +'<p class="small" style="margin:8px 0 0">Beispiele: „Platz 3: zehn Grundschule Mädchen“ · „Lkw 2, Stellplatz 14, vier Teenager Jungs und zwei Unisex“</p></div>';
 document.body.appendChild(bg);VS.res=null;
 bg.addEventListener('click',function(e){if(e.target===bg||e.target.closest('[data-vx]'))vClose();var b=e.target.closest('button');if(!b)return;
  if(b.id==='vmic'){if(VS.on)vStop();else vStart();}
  if(b.id==='vagain'){$('vtxt').value='';vShow();if(vSR())vStart();else $('vtxt').focus();}
  if(b.id==='vok')vApply();
  if(b.dataset.vdel){var k=b.dataset.vdel;if(VS.res){delete VS.res.items[k];VS.manual=true;vRender();}}});
 $('vtxt').addEventListener('input',function(){VS.manual=false;vShow();});
 $('vlkw').addEventListener('change',vRender);$('vplatz').addEventListener('input',vRender);
 bg.addEventListener('input',function(e){var k=e.target.dataset.vn;if(k&&VS.res){var n=Math.max(0,Math.round(num(e.target.value)));if(n)VS.res.items[k]=n;else delete VS.res.items[k];VS.manual=true;vRender(true);}});
 document.addEventListener('keydown',vEsc);
 if(vSR())setTimeout(vStart,150);else setTimeout(function(){$('vtxt').focus();},100);}
function vEsc(e){if(e.key==='Escape')vClose();}
function vClose(){vStop();var bg=$('vsheetbg');if(bg)bg.remove();document.removeEventListener('keydown',vEsc);}
function vStart(){var SR=vSR();if(!SR)return;try{if(VS.rec)VS.rec.abort();}catch(e){}
 var r=new SR();r.lang='de-DE';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;VS.rec=r;VS.on=true;var base=$('vtxt').value&&VS.res&&Object.keys(VS.res.items).length?$('vtxt').value+' und ':'';
 var mic=$('vmic');if(mic)mic.classList.add('on');$('vstat').textContent='Ich höre zu …';
 r.onresult=function(ev){var s='';for(var i=0;i<ev.results.length;i++)s+=ev.results[i][0].transcript;$('vtxt').value=base+s;VS.manual=false;vShow();};
 r.onerror=function(ev){var m={'not-allowed':'Mikrofon nicht erlaubt. Bitte in den Browser-Einstellungen freigeben oder ins Feld diktieren.','no-speech':'Nichts gehört. Tippe erneut auf das Mikrofon.','network':'Spracherkennung braucht Internet. Du kannst auch ins Feld diktieren.','audio-capture':'Kein Mikrofon gefunden.'}[ev.error];if(m&&$('vstat'))$('vstat').textContent=m;};
 r.onend=function(){VS.on=false;var mic2=$('vmic');if(mic2)mic2.classList.remove('on');var st=$('vstat');if(st&&/höre/.test(st.textContent))st.textContent=VS.res&&Object.keys(VS.res.items).length?'Bitte prüfen und übernehmen.':'Tippe aufs Mikrofon und sprich.';};
 try{r.start();}catch(e){VS.on=false;}}
function vStop(){VS.on=false;try{if(VS.rec)VS.rec.stop();}catch(e){}}
function vShow(){var r=vParse($('vtxt').value);VS.res=r;
 if(r.lkw!=null){var x=lkwList().find(function(v){return v.i===r.lkw-1;});if(x)$('vlkw').value=lkwKey(x);}
 if(r.platz!=null)$('vplatz').value=r.platz;vRender();}
function vRender(keepInputs){var r=VS.res,h='',ok=false;if(!r){$('vprev').innerHTML='';return;}
 var lk=$('vlkw').value,p=Math.round(num($('vplatz').value)),st=lk&&p>=1&&p<=PL?palStats(lk,p):null,keys=Object.keys(r.items);
 if(keys.length){ok=true;
  h+='<div class="vlist">'+keys.map(function(k){var n=r.items[k],avail=st?num(st.ld[k])-num(st.u[k]):null,bad=st&&st.tot>0&&avail<n;
   return '<div class="vrow'+(bad?' bad':'')+'"><span class="sxd sx-'+k[0]+'"></span><span class="vlab">'+esc(vLabel(k))+(st&&st.tot>0?'<small>'+(bad?'nur '+Math.max(0,avail)+' auf dem Platz':'auf dem Platz: '+avail+' → danach '+(avail-n))+'</small>':'')+'</span><input type="number" min="0" inputmode="numeric" data-vn="'+k+'" value="'+n+'" aria-label="Anzahl '+esc(vLabel(k))+'"><button type="button" class="bx" data-vdel="'+k+'" aria-label="Entfernen">×</button></div>';}).join('')+'</div>';
  var tot=keys.reduce(function(a,k){return a+r.items[k];},0);h+='<p class="vsum">Zusammen <b>'+tot+'</b> Päckchen'+(p?' von Stellplatz <b>'+p+'</b>':'')+'</p>';}
 else if($('vtxt').value.trim())h+='<p class="wn">Ich habe keine Päckchen erkannt. Nenne Anzahl, Altersgruppe und Jungen, Mädchen oder Unisex, z. B. „fünf Kindergarten Mädchen“.</p>';
 if(r.unclear.length)h+='<p class="small">Nicht verstanden: „'+esc(r.unclear.join('“, „'))+'“</p>';
 if(keys.length&&!p)h+='<p class="wn">Welcher Stellplatz? Bitte unten eintragen oder „Platz 11“ sagen.</p>';
 if(!keepInputs||!$('vprev').querySelector('.vlist'))$('vprev').innerHTML=h;
 else{var sm=$('vprev').querySelector('.vsum');if(sm){var tot2=keys.reduce(function(a,k){return a+r.items[k];},0);sm.innerHTML='Zusammen <b>'+tot2+'</b> Päckchen'+(p?' von Stellplatz <b>'+p+'</b>':'');}}
 $('vok').disabled=!(ok&&p>=1&&p<=PL&&lk);}
function vApply(){var r=VS.res;if(!r)return;var lk=$('vlkw').value,p=Math.round(num($('vplatz').value)),ort=$('vort').value.trim(),d=new Date().toISOString().slice(0,10);
 var a=S.abgaben.find(function(x){return x.lkw===lk&&num(x.platz)===p&&x.datum===d&&String(x.ort||'').trim().toLowerCase()===ort.toLowerCase();});
 if(!a){a={id:rid(),ort:ort,datum:d,pk:{},von:C.user?meTag():'',lkw:lk,platz:p};S.abgaben.push(a);}
 var tot=0;Object.keys(r.items).forEach(function(k){a.pk[k]=num(a.pk[k])+r.items[k];tot+=r.items[k];});
 touch('abgabe:'+a.id);drawAbg();calcPk();if(typeof drawPalView==='function'){drawPalView();drawPalEditor();}
 var st=palStats(lk,p),msg=tot+' Päckchen von Stellplatz '+p+' abgegeben.'+(st.tot>0?' Dort noch '+st.rem+'.':'');
 toast(msg);try{if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(msg);u.lang='de-DE';speechSynthesis.cancel();speechSynthesis.speak(u);}}catch(e){}
 $('vtxt').value='';VS.res=null;vRender();$('vstat')&&($('vstat').textContent='Gespeichert. Für die nächste Entnahme aufs Mikrofon tippen.');}
document.addEventListener('click',function(e){var b=e.target.closest('[data-voice]');if(b)vOpen();});

/* ---------- Mitfahrerliste (CSV der WPK-Anmeldeseite) ---------- */
var MF_COLS=[['l',/^land$/],['t',/^tour$/],['n',/^mitfahrer$/],['f',/funktion/],['k',/^fahrzeug$/],['d',/fahrzeug.?fahrer/]];
var MF_HEAD='"Land";"Tour";"Mitfahrer";"Mitfahrer-Funktion";"Fahrzeug";"Fahrzeug-Fahrer"';
var MF_FN=[['Teamleitung','tl'],['Tourleitung','tl'],['LKW-Fahrer','lkw'],['Busfahrer','bus'],['Med. Personal','med'],['Dolmetscher','dol'],['WPK-Funktionsträger','wpk'],['Mitfahrer','mf']];
var mfOpen={},mfFilter={land:''},mfDelAsk=false,mfKeepAsk=false,mfNewT='';
function mfDecode(buf){var u8=new Uint8Array(buf),t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(u8);}catch(e){t=new TextDecoder('windows-1252').decode(u8);}return t.replace(/^﻿/,'');}
function mfCsv(t){var l0=t.split(/\r?\n/)[0],d=(l0.split(';').length>=l0.split(',').length)?';':',',rows=[],row=[],f='',q=false;
 for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;}
  else if(c==='"')q=true;else if(c===d){row.push(f);f='';}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);f='';if(row.some(function(x){return x.trim();}))rows.push(row);row=[];}else f+=c;}
 row.push(f);if(row.some(function(x){return x.trim();}))rows.push(row);return rows;}
function mfName(s){s=String(s||'').replace(/\s+/g,' ').trim();var m=s.match(/^([^,]+),\s*(.+)$/);return m?m[2].trim()+' '+m[1].trim():s;}
function mfKey(n){return String(n||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss').replace(/[^a-z]/g,'');}
var MF_CLUB=[['rt',/^round ?table/i,'RT','Round Table'],['ot',/^old tablers?/i,'OT','Old Tablers'],['lc',/^ladies circle/i,'LC','Ladies Circle'],['tc',/^tangent/i,'TC','Tangent Club'],['ag',/^agora/i,'ACT','Agora Club Tangent'],['fr',/^freund/i,'','Freund des WPK']];
function mfDedupe(str){var seen={},out=[];str.split(' ').forEach(function(w){var k=w.toLowerCase().replace(/[.,;:]+$/,'');if(!w||(seen[k]&&!/^[&\/-]$/.test(w)))return;seen[k]=1;out.push(w);});return out.join(' ');}
function mfCap(w){return /^[A-ZÄÖÜ]{4,}$/.test(w)?w[0]+w.slice(1).toLowerCase():w;}
function mfClub(s){s=String(s||'').replace(/\s+/g,' ').trim();if(!s)return {c:'',s:'',t:''};
 var m=s.match(/^(.*?)\s*\((.*)\)\s*$/),org=m?m[1].trim():s,det=m?m[2].trim():'',k=MF_CLUB.find(function(x){return x[1].test(org);});
 if(!k)return {c:s,s:s,t:'x'};
 if(k[0]==='fr')return {c:'Freund des WPK',s:'Freund des WPK',t:'fr'};
 if(/41 ?club|club ?41/i.test(det)){var d41=mfDedupe(det.replace(/national board/ig,' ').replace(/\s+/g,' ').trim());return {c:d41,s:d41,t:k[0]};}
 var d=' '+det+' ';
 d=d.replace(/round ?table|ladies circle|old tablers?|agora club tangent|tangent club/gi,' ');
 d=d.replace(/(^|[^a-zäöü])(?:rt|ot|lc|tc|act)\s*(\d+)/gi,'$1 $2 ');
 d=d.replace(/(^|[\s,])(?:rt|ot|lc|tc|act)(?=[\s,]|$)/gi,'$1 ');
 d=d.replace(/(\d+)°/g,'$1');
 var mm=d.match(/(^|\s)(\d+(?:\s*&\s*\d+)*)(?=\s|,|$)/),num='';
 if(mm){num=mm[2].replace(/\s*&\s*/g,' & ');d=d.replace(mm[2],' ');num.split(' & ').forEach(function(n){d=d.replace(new RegExp('(^|\\s)'+n+'(?=[\\s,]|$)','g'),' ');});}
 d=d.replace(/\s*,\s*/g,' ').replace(/\s+/g,' ').trim().replace(/^[-–,\s]+|[-–,\s]+$/g,'');
 d=mfDedupe(d).split(' ').map(mfCap).join(' ');
 var sh=k[2]+num.split(' & ').join(' & '+k[2])+(d?' '+d:'');return {c:k[3]+(num?' '+num:'')+(d?' '+d:''),s:sh,t:k[0]};}
function mfP(o){return Object.assign({id:rid(),n:'',f:'Mitfahrer',l:'',t:'',tel:'',cc:'',club:'',cs:'',ct:'',fs:'',med:'',dol:false,spr:'',wz:'',wt:'',st:'',auto:false,src:[]},o);}
function mfParse(text,file){var rows=mfCsv(text);if(!rows.length)throw new Error('Die Datei ist leer.');
 var hd=rows[0].map(function(h){return h.trim().toLowerCase();});
 if(hd.indexOf('kennzeichen')>=0&&hd.indexOf('fahrzeugart')>=0)return mfParseFz(rows,hd,file);
 if(hd.indexOf('benutzer vorname')>=0)return mfParseAnm(rows,hd,file);
 var ix={};MF_COLS.forEach(function(c){ix[c[0]]=hd.findIndex(function(h){return c[1].test(h);});});
 if(ix.l<0||ix.n<0||ix.k<0)throw new Error('Diese Datei kennt die App nicht. Erwartet wird die Tourenplanung (Spalten Land, Tour, Mitfahrer, Mitfahrer-Funktion, Fahrzeug, Fahrzeug-Fahrer) oder die Mitfahrerliste der Anmeldeseite.');
 var R={type:'plan',file:file,lands:{},p:[],fz:[],bad:0},seenP={},seenF={};
 rows.slice(1).forEach(function(r){var g=function(k){return ix[k]>=0?String(r[ix[k]]||'').trim():'';},l=g('l'),t=g('t'),n=g('n'),k=g('k');if(!l)return;
  if(!R.lands[l])R.lands[l]=[];if(t&&R.lands[l].indexOf(t)<0)R.lands[l].push(t);
  if(/�/.test(n+g('d')))R.bad++;
  if(n){var nm=mfName(n),key=mfKey(nm);if(!seenP[key]){seenP[key]=1;R.p.push(mfP({n:nm,f:g('f')||'Mitfahrer',l:l,t:t,src:['plan']}));}}
  if(k){var kk=k.toUpperCase().replace(/\s+/g,' '),key2=kk.replace(/[\s-]/g,'');if(!seenF[key2]){seenF[key2]=1;R.fz.push({id:rid(),k:kk,l:l,t:t,typ:'',drv:g('d').split('|').map(mfName).filter(function(n){return /[a-zäöü]/i.test(n);}),auto:false,src:['plan']});}}});
 R.fz.forEach(function(v){var drvP=v.drv.map(function(n){return R.p.find(function(p){return mfKey(p.n)===mfKey(n);});}).filter(Boolean);v.typ=drvP.some(function(p){return /lkw/i.test(p.f);})?'lkw':drvP.some(function(p){return /bus/i.test(p.f);})?'bus':'pkw';});
 return R;}
function mfParseAnm(rows,hd,file){var col=function(n){return hd.indexOf(n);},R={type:'anm',file:file,lands:{},p:[],fz:[],bad:0,skip:0},seen={};
 var C2={org:col('benutzer organisation'),st:col('status'),v:col('benutzer vorname'),n:col('benutzer nachname'),mob:col('benutzer mobilfunk'),tel:col('benutzer tel'),cc:col('benutzer land'),fs:col('führerschein-typ'),med:col('medizinische ausbildung'),medArt:col('art der medizinischen ausbildung'),dol:col('dolmetscher'),spr:col('sprachkenntnisse'),
  wz:col('wunschziel'),wt:col('wunschtour'),l:col('ziel-land (bestätigt)'),t:col('ziel-tour (bestätigt)'),f:col('mitfahrer-funktion (bestätigt)'),l2:col('ziel-land (vorgeschlagen)'),t2:col('ziel-tour (vorgeschlagen)'),f2:col('mitfahrer-funktion (vorgeschlagen)')};
 if(C2.v<0||C2.n<0)throw new Error('In der Mitfahrerliste fehlen die Spalten „Benutzer Vorname“ und „Benutzer Nachname“.');
 rows.slice(1).forEach(function(r){var g=function(k){return C2[k]>=0?String(r[C2[k]]||'').trim():'';};var st=g('st').toLowerCase();if(st==='abgelehnt'){R.skip++;return;}
  var nm=(g('v')+' '+g('n')).replace(/\s+/g,' ').trim();if(!nm)return;var key=mfKey(nm);if(seen[key])return;seen[key]=1;if(/�/.test(nm))R.bad++;
  var l=g('l')||g('l2'),t=g('l')?g('t'):g('t2'),fs=g('fs');
  if(l){if(!R.lands[l])R.lands[l]=[];if(t&&R.lands[l].indexOf(t)<0)R.lands[l].push(t);}
  R.p.push(mfP({n:nm,f:g('f')||g('f2')||'Mitfahrer',l:l,t:l?t:'',tel:g('mob')||g('tel'),cc:g('cc'),fs:/kein/i.test(fs)?'':fs.split(' ')[0],med:/^ja/i.test(g('med'))?(g('medArt')||'ja'):'',dol:/^ja/i.test(g('dol')),spr:g('spr'),
   wz:/egal/i.test(g('wz'))?'':g('wz'),wt:g('wt'),st:st==='offen'?'offen':'',club:mfClub(g('org')).c,cs:mfClub(g('org')).s,ct:mfClub(g('org')).t,src:['anm']}));});
 return R;}
function mfVK(k){return String(k||'').toUpperCase().replace(/[^A-Z0-9ÄÖÜ]/g,'');}
function mfPlate(s){s=String(s||'').replace(/\s+/g,' ').trim().toUpperCase();return /\d/.test(s)&&/[A-ZÄÖÜ]/.test(s)&&!/^X+[- ]?X+$/.test(s)?s:'';}
function mfClean(s){s=String(s||'').replace(/\s+/g,' ').trim();return /^(x+|\?+|-|tbd|k\.?a\.?|0|keine?|nein|j|\.)$/i.test(s)?'':s;}
function mfParseFz(rows,hd,file){var col=function(n){return hd.indexOf(n);},R={type:'fz',file:file,lands:{},p:[],fz:[],bad:0,skip:0},seen={};
 var C3={st:col('status'),v:col('benutzer vorname'),n:col('benutzer nachname'),mob:col('benutzer mobilfunk'),tel:col('benutzer tel'),cc:col('benutzer land'),org:col('benutzer organisation'),art:col('fahrzeugart'),desc:col('fahrzeugbeschreibung'),kz:col('kennzeichen'),anh:col('anhänger/auflieger'),akz:col('anhänger/auflieger kennzeichen'),
  tank:col('tankvolumen (in l)'),gw:col('gesamtgewicht (komplett in t)'),ket:col('schneeketten'),strom:col('stromanschluss im führungshaus'),zoll:col('zollschlussfähigkeit'),tir:col('tir-zeichen'),obu:col('obu'),gobox:col('go-box'),emi:col('emissionsklasse'),achs:col('gesamt-achszahl'),pbox:col('palettenboxen'),vs:col('vorschäden am fahrzeug'),l:col('ziel-land'),t:col('ziel-tour'),mk:col('fahrzeugschein feld d1'),md:col('fahrzeugschein feld d3'),note:col('kommentar')};
 if(C3.kz<0)throw new Error('In der Fahrzeugliste fehlt die Spalte „Kennzeichen“.');
 rows.slice(1).forEach(function(r){var g=function(k){return C3[k]>=0?String(r[C3[k]]||'').trim():'';};if(/abgelehnt/i.test(g('st'))){R.skip++;return;}
  var kz=mfPlate(g('kz'));if(!kz)return;var key=mfVK(kz);if(seen[key])return;seen[key]=1;var l=g('l'),t=g('t'),art=g('art').toLowerCase();
  if(l){if(!R.lands[l])R.lands[l]=[];if(t&&R.lands[l].indexOf(t)<0)R.lands[l].push(t);}
  var cl=mfClub(g('org')),anh=g('anh'),mk=mfClean(g('mk')),md=mfClean(g('md'));if(/^[A-Z0-9 \-\/,.]{2,}$/.test(md)&&!/[a-z]/.test(md)&&md.length>12)md='';
  var tags=[];if(/ben[öo]tigt/i.test(g('ket')))tags.push('Schneeketten benötigt');else if(/vorhanden/i.test(g('ket')))tags.push('Schneeketten');
  if(/ben[öo]tigt/i.test(g('gobox')))tags.push('GO-Box benötigt');else if(/vorhanden/i.test(g('gobox')))tags.push('GO-Box');
  if(/^ja/i.test(g('tir')))tags.push('TIR');if(/^ja/i.test(g('zoll')))tags.push('Zollverschluss');if(/^ja/i.test(g('pbox')))tags.push('Palettenboxen');
  R.fz.push({id:rid(),k:kz,l:l,t:l?t:'',typ:/zugmaschine|lkw/.test(art)?'lkw':/bus/.test(art)?'bus':'pkw',drv:[],auto:false,src:['fz'],
   desc:mfClean(g('desc')),mk:[mk.replace(/^merc?e?d?e?s?[- ]?benz$/i,'Mercedes-Benz').replace(/^(volkswagen,? ?vw|vw|volkswagen vw|vokswagen)$/i,'Volkswagen'),md].filter(Boolean).join(' ').replace(/\s+/g,' '),
   anh:/kein/i.test(anh)||!anh?'':/auflieger/i.test(anh)?'Auflieger':/anhänger/i.test(anh)?'Anhänger':'',akz:/kein/i.test(anh)?'':mfPlate(g('akz')),
   hn:(g('v')+' '+g('n')).replace(/\s+/g,' ').trim(),htel:g('mob')||g('tel'),hcc:g('cc'),hclub:cl.s||'',hct:cl.t||'',
   tank:mfClean(g('tank')),achs:mfClean(g('achs')),emi:mfClean(g('emi')),tags:tags,vs:/^(nein|keine?|j|-|keine vorhanden)\b|nicht vorhanden/i.test(g('vs'))?'':mfClean(g('vs')),note:mfClean(g('note'))});});
 return R;}
function mfMergeV(oldL,newL,type){var out=[],byK={},used={};oldL.forEach(function(v){byK[mfVK(v.k)]=v;});
 newL.forEach(function(nv){var k=mfVK(nv.k),ov=byK[k];used[k]=1;if(!ov){out.push(nv);return;}var m=Object.assign({},ov);m.src=(ov.src||['plan']).filter(function(x){return x!==type;}).concat([type]);
  if(type==='plan'){if(nv.l){m.l=nv.l;if(nv.t){m.t=nv.t;m.auto=false;}}if(nv.drv.length)m.drv=nv.drv;if(!m.typ||(ov.src||[]).indexOf('fz')<0)m.typ=m.typ||nv.typ;}
  else{Object.keys(nv).forEach(function(f){if(['id','l','t','auto','src','drv','k'].indexOf(f)<0&&nv[f]!==''&&nv[f]!=null)m[f]=nv[f];});if(!m.l&&nv.l){m.l=nv.l;m.t=nv.t;m.auto=false;}else if(m.l===nv.l&&!m.t&&nv.t){m.t=nv.t;m.auto=false;}}
  out.push(m);});
 oldL.forEach(function(ov){var k=mfVK(ov.k);if(used[k])return;var src=(ov.src||['plan']).filter(function(x){return x!==type;});if(src.length){var m=Object.assign({},ov);m.src=src;out.push(m);}});return out;}
function mfMerge(R){var M=S.mf&&S.mf.csv?S.mf:null,out={csv:1,year:new Date().getFullYear(),at:new Date().toISOString(),files:{},lands:{},p:[],fz:[],only:M&&M.only||'',bad:R.bad};
 if(M){out.year=Math.max(out.year,M.year||0);out.files=Object.assign({},M.files||{});if(M.file&&!M.files)out.files.plan=M.file;}
 out.files[R.type]=R.file;
 var addLand=function(src){Object.keys(src||{}).forEach(function(l){if(!out.lands[l])out.lands[l]=[];src[l].forEach(function(t){if(out.lands[l].indexOf(t)<0)out.lands[l].push(t);});});};
 if(M)addLand(M.lands);addLand(R.lands);
 var byKey={};(M?M.p:[]).forEach(function(p){byKey[mfKey(p.n)]=p;});var used={};
 R.p.forEach(function(np){var k=mfKey(np.n),op=byKey[k];used[k]=1;
  if(!op){out.p.push(np);return;}
  var m=Object.assign({},op);m.src=(op.src||[]).filter(function(s){return s!==R.type;}).concat([R.type]);
  if(R.type==='plan'){m.n=np.n;m.f=np.f||m.f;if(np.l){m.l=np.l;m.t=np.t||m.t;m.auto=np.t?false:m.auto;}}
  else{['tel','cc','club','cs','ct','fs','med','dol','spr','wz','wt'].forEach(function(f){if(np[f])m[f]=np[f];});m.st=np.st;if(!m.l&&np.l){m.l=np.l;m.t=np.t;}else if(np.l===m.l&&np.t&&!m.t){m.t=np.t;}if(!/�/.test(np.n)&&/�/.test(m.n))m.n=np.n;if((!m.f||m.f==='Mitfahrer')&&np.f)m.f=np.f;}
  out.p.push(m);});
 (M?M.p:[]).forEach(function(op){var k=mfKey(op.n);if(used[k])return;var src=(op.src||['plan']).filter(function(s){return s!==R.type;});if(src.length){var m=Object.assign({},op);m.src=src;out.p.push(m);}});
 out.fz=R.type==='anm'?(M?M.fz.slice():[]):mfMergeV(M?M.fz:[],R.fz,R.type);
 if(R.type==='fz')out.p=(M?M.p:[]).slice();
 if(out.only)mfKeepOnly(out,out.only);
 return out;}
function mfKeepOnly(M,L){M.only=L;Object.keys(M.lands).forEach(function(l){if(l!==L)delete M.lands[l];});if(!M.lands[L])M.lands[L]=[];
 M.p=M.p.filter(function(p){return p.l===L||(!p.l&&mfWishLand(p,M)===L);});M.p.forEach(function(p){if(!p.l){p.l=L;p.t='';}});M.fz=M.fz.filter(function(v){return v.l===L;});}
function mfWishLand(p,M){var w=String(p.wz||'').trim();if(!w)return '';var ls=Object.keys(M.lands).concat(Object.keys(REGIONS));if(ls.indexOf(w)>=0)return w;var c=ls.filter(function(l,i,a){return a.indexOf(l)===i&&l.indexOf(w)===0;});return c.length===1?c[0]:'';}
function mfAuto(M,only){var n=0;
 M.p.forEach(function(p){if(!p.l&&p.st!=='offen'){var wl=mfWishLand(p,M);if(wl&&(!only||only===wl)){p.l=wl;if(!M.lands[wl])M.lands[wl]=[];}}});
 Object.keys(M.lands).forEach(function(l){if(only&&l!==only)return;
  var openP=M.p.filter(function(p){return p.l===l&&!p.t&&p.st!=='offen';}),openF=M.fz.filter(function(v){return v.l===l&&!v.t;});if(!openP.length&&!openF.length)return;
  var T0=M.lands[l];if(!T0.length)(TOURS[l]&&TOURS[l].length?TOURS[l]:['Tour 1']).forEach(function(t){T0.push(t);});
  var cnt=function(arr,t,fn){return arr.filter(function(x){return x.l===l&&x.t===t&&(!fn||fn(x));}).length;};
  var pick=function(arr,fn){return T0.slice().sort(function(a,b){return cnt(arr,a,fn)-cnt(arr,b,fn)||cnt(M.p,a)-cnt(M.p,b);})[0];};
  openP.sort(function(a,b){return mfRank(a.f)-mfRank(b.f);}).forEach(function(p){var w=String(p.wt||'').toLowerCase(),hit=w?T0.find(function(t){return w.indexOf(t.toLowerCase())>=0||t.toLowerCase().indexOf(w)>=0;}):null;var fl=mfKind(p.f);p.t=hit||pick(M.p,function(x){return mfKind(x.f)===fl;});p.auto=true;n++;});
  openF.forEach(function(v){v.t=pick(M.fz);v.auto=true;n++;});});return n;}
function mfKind(f){var m=MF_FN.find(function(x){return x[0].toLowerCase()===String(f||'').toLowerCase();});return m?m[1]:'mf';}
function mfRank(f){var k=mfKind(f);return ['tl','lkw','bus','med','dol','wpk','mf'].indexOf(k);}
function mfEnsureRegions(){var M=S.mf;if(!M||!M.lands)return;Object.keys(M.lands).forEach(function(l){if(!REGIONS[l])REGIONS[l]=clone(REG_NEUTRAL);});
 var sel=$('region');if(sel){var have=[].map.call(sel.options,function(o){return o.value||o.textContent;});Object.keys(REGIONS).forEach(function(l){if(have.indexOf(l)<0){var o=document.createElement('option');o.textContent=l;sel.appendChild(o);}});sel.value=S.region||'';}}
function mfExpired(){var M=S.mf;return !!(M&&M.csv&&M.year&&new Date().getFullYear()>M.year);}
function mfWipe(){var names={};if(S.mf)S.mf.p.forEach(function(p){names[p.n.toLowerCase()]=1;});
 S.mf=null;['pkw','lkw','bus'].forEach(function(k){(S.fz[k]||[]).forEach(function(o){if(o){o.leiter='';o.crew='';o.kz='';}});});S.ohneFz=[];
 S.beitrList=(S.beitrList||[]).filter(function(e){return !names[String(e.n||'').toLowerCase()];});
 S.kontakte=(S.kontakte||[]).filter(function(k){return !(k.mf&&names[String(k.name||'').toLowerCase()]);});if(!S.kontakte.length)S.kontakte=[{rolle:'',name:'',tel:''}];}
function mfStat(l,t){var M=S.mf,P=M.p.filter(function(p){return p.l===l&&p.t===t&&(t||p.st!=='offen');}),F=M.fz.filter(function(v){return v.l===l&&v.t===t;});return{p:P,f:F,lkwF:P.filter(function(p){return mfKind(p.f)==='lkw';}).length};}
function mfToursOf(l){var M=S.mf,T=(M&&M.lands[l]||[]).slice();(TOURS[l]||[]).forEach(function(t){if(T.indexOf(t)<0)T.push(t);});return T.sort(function(a,b){return a.localeCompare(b,'de',{numeric:true});});}
function mfLands(){var M=S.mf;return M?Object.keys(M.lands).sort(function(a,b){return a.localeCompare(b,'de');}):[];}
function mfSelOpts(l,t){var h='',L=mfLands();
 if(l){h+='<optgroup label="'+esc(l)+'"><option value="'+esc(l)+'|"'+(t?'':' selected')+'>– keine Tour –</option>'+mfToursOf(l).map(function(x){return '<option value="'+esc(l+'|'+x)+'"'+(x===t?' selected':'')+'>'+esc(tourDisplay(x))+'</option>';}).join('')+'</optgroup>';}
 else h+='<option value="|" selected>– Land und Tour wählen –</option>';
 L.filter(function(x){return x!==l;}).forEach(function(x){h+='<optgroup label="'+esc(x)+'">'+mfToursOf(x).map(function(y){return '<option value="'+esc(x+'|'+y)+'">'+esc(tourDisplay(y))+'</option>';}).join('')+'<option value="'+esc(x)+'|">'+esc(x)+' ohne Tour</option></optgroup>';});
 return h;}
function mfTel(p){var tl=telIntl(p.tel,CC[p.cc]||'49');return tl?'<a class="mftel" href="tel:'+esc(tl)+'">'+i2('phone')+esc(tl.replace(/^(\+\d{2})(\d{3})/,'$1 $2 '))+'</a>':'';}
function mfPRow(p){var k=mfKind(p.f),bad=/�/.test(p.n),tags=[];
 if(p.fs&&/^(C|CE|C1|C1E|D|DE)$/.test(p.fs))tags.push('Führerschein '+p.fs);if(p.med)tags.push(p.med==='ja'?'medizinisch':p.med);if(p.dol)tags.push('Dolmetscher');if(p.st==='offen')tags.push('Anmeldung offen');if(!p.t&&p.wt)tags.push('Wunsch: '+p.wt);else if(!p.l&&p.wz)tags.push('Wunsch: '+p.wz);
 return '<div class="mfr mfp" data-mp="'+p.id+'"><span class="mfn"><span class="mfnm">'+(bad?'<input data-mpn value="'+esc(p.n)+'" aria-label="Name korrigieren">':'<b>'+esc(p.n)+'</b>')+(p.auto?'<span class="mfauto" title="automatisch zugeordnet">auto</span>':'')+'</span>'
  +('<span class="mfx"><span class="mfb mfb-'+k+'">'+esc(p.f||'Mitfahrer')+'</span>'+(p.club?'<span class="mfclub cl-'+esc(p.ct||'x')+'" title="'+esc(p.club)+'">'+esc(p.cs||p.club)+'</span>':'')+mfTel(p)+tags.map(function(x){return '<span class="mftag'+(/offen/.test(x)?' warn':'')+'">'+esc(x)+'</span>';}).join('')+'</span>')+'</span>'
  +'<select data-mpt aria-label="Land und Tour für '+esc(p.n)+'">'+mfSelOpts(p.l,p.t)+'</select></div>';}
function mfDrvSel(v,ppl){var n=v.typ==='lkw'?3:v.typ==='bus'?2:1,h='';
 for(var i=0;i<n;i++){var cur=v.drv[i]||'';if(i>0&&!v.drv[i-1]&&!cur)break;
  var lab=i===0?(v.typ==='lkw'?'1. Fahrer':'Fahrer'):(i+1)+'. Fahrer'+(i===2?' (optional)':'');
  h+='<select data-mvd="'+i+'" aria-label="'+esc(lab+' '+v.k)+'"><option value="">– '+esc(lab)+' –</option>'+ppl.filter(function(p){return p.n===cur||v.drv.indexOf(p.n)<0;}).sort(function(a,b){return (mfKind(a.f)==='lkw'?0:1)-(mfKind(b.f)==='lkw'?0:1)||a.n.localeCompare(b.n,'de');}).map(function(p){return '<option value="'+esc(p.n)+'"'+(p.n===cur?' selected':'')+'>'+esc(p.n)+(mfKind(p.f)==='lkw'?' (Lkw)':'')+'</option>';}).join('')+(cur&&!ppl.some(function(p){return p.n===cur;})?'<option selected>'+esc(cur)+'</option>':'')+'</select>';}
 return h;}
function mfVRow(v){var ppl=S.mf.p.filter(function(p){return p.l===v.l&&(!v.t||p.t===v.t);}),tl=v.htel?telIntl(v.htel,CC[v.hcc]||'49'):'';
 var info=[v.mk||v.desc,v.anh?(v.anh+(v.akz?' '+v.akz:' Kennzeichen offen')):''].filter(Boolean).join(' · ');
 var tags=(v.tags||[]).map(function(x){return '<span class="mftag'+(/benötigt/.test(x)?' warn':'')+'">'+esc(x)+'</span>';}).join('');
 return '<div class="mfr mfv" data-mv="'+v.id+'"><span class="mfn"><span class="mfnm"><span class="fzkz">'+esc(v.k)+'</span>'+(v.auto?'<span class="mfauto">auto</span>':'')+'</span>'
  +'<span class="mfvt" role="group" aria-label="Fahrzeugart">'+['pkw','lkw','bus'].map(function(t){return '<button type="button" data-mvt="'+t+'" aria-pressed="'+(v.typ===t)+'" title="'+({pkw:'Pkw',lkw:'Lkw',bus:'Bus'})[t]+'">'+FZSVG[t]+'</button>';}).join('')+'</span>'
  +(info?'<span class="mfvi">'+esc(info)+'</span>':'')
  +(v.hn||tags?'<span class="mfx">'+(v.hn?'<span class="mfvh">Gestellt von '+esc(v.hn)+'</span>'+(v.hclub?'<span class="mfclub cl-'+esc(v.hct||'x')+'">'+esc(v.hclub)+'</span>':'')+(tl?'<a class="mftel" href="tel:'+esc(tl)+'">'+i2('phone')+esc(tl.replace(/^(\+\d{2})(\d{3})/,'$1 $2 '))+'</a>':''):'')+tags+'</span>':'')
  +(v.vs||v.note?'<details class="mfvd"><summary>'+(v.vs?'Vorschäden und Hinweise':'Hinweis')+'</summary>'+(v.vs?'<p><b>Vorschäden:</b> '+esc(v.vs)+'</p>':'')+(v.note?'<p>'+esc(v.note)+'</p>':'')+'</details>':'')+'</span>'
  +'<span class="mfsel"><select data-mvtour aria-label="Tour für '+esc(v.k)+'">'+mfSelOpts(v.l,v.t)+'</select>'
  +mfDrvSel(v,ppl)+'</span></div>';}
function drawMfl(){var host=$('mflbody');if(!host)return;var M=S.mf;
 var up=function(t1){return '<input type="file" id="mfFile" class="vh" accept=".csv,text/csv,text/plain"><label for="mfFile" class="upl"><span class="stdot">'+i2('upload')+'</span><span class="stt"><b class="stn">'+t1+'</b><span class="stm">Tourenplanung oder Mitfahrerliste der WPK-Anmeldeseite (CSV). Die App erkennt die Datei selbst.</span></span></label>';};
 if(!M){host.innerHTML=up('CSV hochladen')+'<p class="info" style="margin-top:12px">Die CSV-Liste bleibt im Browser und kann in der .wpk-Sicherung enthalten sein. Übernommene Namen können mit der Planung geteilt werden. Lade beide Dateien hoch, die Reihenfolge ist egal: die Tourenplanung (Touren) und die Mitfahrerliste (alle Anmeldungen mit Telefon und Club). Die Fahrzeugliste lädst du unter „Fahrzeuge und Besatzung“ hoch.</p><button type="button" class="baddl" id="mfTpl">'+i2('download')+'Leere Vorlage Tourenplanung herunterladen</button><p id="mflmsg" class="small" aria-live="polite"></p>';return;}
 var lands=mfLands(),noLand=M.p.filter(function(p){return !p.l;});if(mfFilter.land!=='-'&&mfFilter.land&&lands.indexOf(mfFilter.land)<0)mfFilter.land='';
 var L=mfFilter.land||(M.only&&lands.indexOf(M.only)>=0?M.only:(regionOf()&&lands.indexOf(regionOf())>=0?regionOf():lands[0]));if(L==='-'&&!noLand.length)L=lands[0];
 var files=M.files||{},openP=M.p.filter(function(p){return !p.t;}).length,openF=M.fz.filter(function(v){return !v.t;}).length,autoN=M.p.concat(M.fz).filter(function(x){return x.auto;}).length,withTel=M.p.filter(function(p){return p.tel;}).length;
 var h='<div class="mfsum"><div class="mfsh"><span class="stdot">'+i2('users')+'</span><span class="stt"><b class="stn">'+(M.only?'Mitfahrer '+esc(M.only):'Mitfahrerliste')+'</b><span class="stm">'+[files.plan?'Tourenplanung ✓':'Tourenplanung fehlt',files.anm?'Mitfahrerliste ✓':'Mitfahrerliste fehlt',files.fz?'Fahrzeugliste ✓':'Fahrzeugliste unter „Fahrzeuge“ hochladen'].join(' · ')+'<br>Eingelesen am '+esc(dde(String(M.at).slice(0,10)))+' · Jahresbereinigung ab '+(M.year+1)+'</span></span></div>'
  +'<div class="sum"><div><b>'+M.p.length+'</b><span>Personen</span></div><div><b>'+M.fz.length+'</b><span>Fahrzeuge</span></div><div><b>'+withTel+'</b><span>mit Telefon</span></div><div><b>'+(openP+openF)+'</b><span>ohne Tour</span></div></div>'
  +(M.bad?'<p class="wn">In '+M.bad+' Namen fehlen Umlaute schon in der Datei (�). Diese Namen kannst du unten direkt korrigieren.</p>':'')
  +(autoN?'<p class="small">'+autoN+' Einträge ohne Tour hat die App automatisch verteilt (markiert mit „auto“), nach Wunschtour oder gleichmäßig. Du kannst jede Zuordnung ändern.</p>':'')+'</div>';
 h+='<div class="lkwsel mfland" role="group" aria-label="Land">'+lands.map(function(l){return '<button type="button" data-mland="'+esc(l)+'" aria-pressed="'+(l===L)+'">'+esc(l)+'<em>'+M.p.filter(function(p){return p.l===l;}).length+'</em></button>';}).join('')
  +(noLand.length?'<button type="button" data-mland="-" aria-pressed="'+(L==='-')+'">Ohne Land<em>'+noLand.length+'</em></button>':'')+'</div>';
 if(lands.length>1||noLand.length){if(L!=='-')h+='<button type="button" class="mfkeep'+(mfKeepAsk?' ask':'')+'" data-mkeep="'+esc(L)+'">'+i2('trash')+(mfKeepAsk?'Wirklich alle anderen Länder entfernen?':'Nur '+esc(L)+' behalten, andere Länder entfernen')+'</button>';}
 else if(M.only)h+='<p class="small">Nur '+esc(M.only)+': Beim nächsten Einlesen entfernt die App andere Länder automatisch.</p>';
 if(L==='-'){h+='<div class="mft open"><div class="mfth"><span class="stt"><b class="stn">Noch keinem Land zugeordnet</b><span class="stm">Wähle für jede Person Land und Tour.</span></span></div>'+noLand.sort(function(a,b){return a.n.localeCompare(b.n,'de');}).map(mfPRow).join('')+'</div>';}
 else{var T=mfToursOf(L),un=mfStat(L,'');
  if(un.p.length||un.f.length)h+='<div class="mft open"><div class="mfth"><span class="stt"><b class="stn">Noch keiner Tour zugeordnet</b><span class="stm">'+plural(un.p.length,'Person','Personen')+' · '+plural(un.f.length,'Fahrzeug','Fahrzeuge')+'</span></span><button type="button" class="mini" data-mauto="'+esc(L)+'">Automatisch verteilen</button></div>'+un.p.map(mfPRow).join('')+un.f.map(mfVRow).join('')+'</div>';
  T.forEach(function(t){var s=mfStat(L,t),cur=regionOf()===L&&S.tour===t;
   var ok2=L+'|'+t,op=(ok2 in mfOpen)?mfOpen[ok2]:cur;h+='<details class="mft'+(cur?' cur':'')+'" data-otour="'+esc(ok2)+'"'+(op?' open':'')+'><summary class="mfth"><span class="stt"><b class="stn">'+esc(tourDisplay(t))+(cur?' <span class="mfcur">in Planung</span>':'')+'</b><span class="stm">'+[plural(s.p.length,'Person','Personen'),plural(s.f.length,'Fahrzeug','Fahrzeuge'),s.lkwF?s.lkwF+' Lkw-Fahrer':''].filter(Boolean).join(' · ')+'</span></span><span class="clchev" aria-hidden="true"></span></summary>'
    +'<div class="mftb">'+(s.p.length+s.f.length?s.p.slice().sort(function(a,b){return mfRank(a.f)-mfRank(b.f)||a.n.localeCompare(b.n,'de');}).map(mfPRow).join('')+s.f.map(mfVRow).join(''):'<p class="mute small">Noch niemand zugeordnet.</p>')
    +'<button type="button" class="wbtn'+(cur?'':' primary')+'" data-mapply="'+esc(t)+'" data-ml="'+esc(L)+'">'+i2('truck')+(cur?'Erneut in die Planung übernehmen':'Diese Tour planen')+'</button></div></details>';});
  h+='<div class="mfnew"><input id="mfNewT" placeholder="Neue Tour in '+esc(L)+'" value="'+esc(mfNewT)+'"><button type="button" class="mini" data-mnew="'+esc(L)+'">Tour anlegen</button></div>';}
 h+=up(files.plan&&files.anm?'Neue Datei einlesen':'Weitere Datei einlesen')+'<div class="acttiles" style="margin-top:12px"><button type="button" class="acttile" id="mfTpl">'+i2('download')+'<b>Leere Vorlage</b><span>Tourenplanung mit den richtigen Spalten</span></button><button type="button" class="acttile" id="mfDel">'+i2('trash')+'<b>'+(mfDelAsk?'Wirklich löschen?':'Liste jetzt löschen')+'</b><span>Personen, Fahrzeuge und Namen in der Planung</span></button></div><p id="mflmsg" class="small" aria-live="polite"></p>';
 host.innerHTML=h;}
function mfApply(l,t){var M=S.mf;if(!M)return null;S.region=l;S.tour=t;var inT=function(x){return x.l===l&&(t==='*'?tourIn(x.t):x.t===t);},P=M.p.filter(function(p){return inT(p)&&p.st!=='offen';}),V=M.fz.filter(inT),used={},nv=0;
 var byT={pkw:[],lkw:[],bus:[]};V.forEach(function(v){byT[v.typ||'pkw'].push(v);});
 var lkwDr=P.filter(function(p){return mfKind(p.f)==='lkw'&&!V.some(function(v){return v.drv.some(function(n){return mfKey(n)===mfKey(p.n);});});});
 var isLD=function(n){var q=P.find(function(p){return mfKey(p.n)===mfKey(n);});return q&&mfKind(q.f)==='lkw';};var needL=byT.lkw.filter(function(v){return !v.drv.some(isLD);});
 var extra=Math.max(0,Math.ceil(lkwDr.length/2)-needL.length);
 ['pkw','lkw','bus'].forEach(function(k){if(!S.fz[k])S.fz[k]=[];var list=byT[k].map(function(v){return{kz:v.k+(v.akz?' + '+v.akz:''),drv:v.drv.slice(),t:v.t||''};});if(k==='lkw')for(var e=0;e<extra;e++)list.push({kz:'',drv:[]});
  if(list.length>fzCount(k))S[k]=String(list.length);
  list.forEach(function(v,i){var o=S.fz[k][i]||(S.fz[k][i]={ruf:'',kz:'',team:'',leiter:'',crew:''});if(!o.kz)o.kz=v.kz;if(!o.tour&&v.t&&o.kz===v.kz)o.tour=v.t;
   if(k==='lkw'&&!v.drv.some(isLD)){var a=lkwDr.shift(),b=lkwDr.shift(),nd=[];if(a)nd.push(a.n);if(b)nd.push(b.n);v.drv=nd.concat(v.drv);}
   if(!o.leiter&&v.drv[0])o.leiter=v.drv[0];if(!o.crew&&v.drv.length>1)o.crew=v.drv.slice(1).join(', ');nv++;});});
 ['pkw','lkw','bus'].forEach(function(k){(S.fz[k]||[]).slice(0,fzCount(k)).forEach(function(o){if(!o)return;[o.leiter].concat(splitNames(o.crew)).forEach(function(n){if(n)used[mfKey(n)]=1;});});});
 var tl=P.filter(function(p){return mfKind(p.f)==='tl'&&!used[mfKey(p.n)];});(S.fz.pkw||[]).slice(0,fzCount('pkw')).forEach(function(o){if(o&&!o.leiter&&tl.length){o.leiter=tl.shift().n;used[mfKey(o.leiter)]=1;}});
 S.ohneFz=P.filter(function(p){return !used[mfKey(p.n)];}).map(function(p){return p.n;});
 var sc=l+'|'+(t==='*'?'':t),nb=0;if(!S.beitrList)S.beitrList=[];P.forEach(function(p){if(!S.beitrList.some(function(e){return bKey(e.n)===bKey(p.n);})){S.beitrList.push({id:rid(),n:p.n,s:t==='*'?l+'|'+(p.t||''):sc,b:String(bStd()),paid:false,d:'',note:''});nb++;}});
 var nk=0;P.filter(function(p){return mfKind(p.f)==='tl'&&p.tel;}).forEach(function(p){if(S.kontakte.some(function(k){return mfKey(k.name)===mfKey(p.n);}))return;var blank=S.kontakte.findIndex(function(k){return !k.name&&!k.tel&&!k.rolle;});var k={rolle:p.f+(t&&t!=='*'?' '+t:''),name:p.n,tel:telIntl(p.tel,CC[p.cc]||'49'),mf:1};if(blank>=0)S.kontakte[blank]=k;else S.kontakte.push(k);nk++;});
 return{v:nv,p:P.length,o:S.ohneFz.length,b:nb,k:nk};}
function mfAfterApply(res){touch('konvoi','fahrzeuge','beitraege','mitfahrer');fillFields(true);drawTourSel();drawFz();drawFzImp();drawOhneFz();drawBeitr();drawK();drawCoverPrev();drawUnterkunft();renderRoadbook();drawMfl();
 return res?plural(res.v,'Fahrzeug','Fahrzeuge')+' und '+plural(res.p,'Person','Personen')+' übernommen'+(res.o?', '+res.o+' davon noch ohne Fahrzeug':'')+(res.b?', '+res.b+' in die Mitfahrerbeiträge':'')+(res.k?', '+plural(res.k,'Leitung','Leitungen')+' mit Telefon zu den Ansprechpartnern':'')+'.':'';}
async function mfLoadFile(f,msgId){try{var R=mfParse(mfDecode(await f.arrayBuffer()),f.name),M2=mfMerge(R),n=mfAuto(M2,M2.only);S.mf=M2;mfEnsureRegions();mfDelAsk=false;mfKeepAsk=false;touch('mitfahrer');drawTourSel();drawMfl();drawFzImp();
   var what=R.type==='anm'?'Mitfahrerliste':R.type==='fz'?'Fahrzeugliste':'Tourenplanung',m=$(msgId);
   if(m)m.innerHTML='<span class="ok">'+what+' erkannt: '+(R.type==='fz'?plural(R.fz.length,'Fahrzeug','Fahrzeuge'):plural(R.p.length,'Person','Personen')+(R.type==='plan'?' und '+plural(R.fz.length,'Fahrzeug','Fahrzeuge'):''))+' eingelesen.</span>'+(R.skip?' '+R.skip+' abgelehnte Anmeldungen übersprungen.':'')+(n?' '+n+' ohne Tour wurden automatisch verteilt.':'')+(M2.only?' Nur '+esc(M2.only)+' behalten.':'')+(R.type==='anm'?' Übernommen werden nur Name, Telefon, Club, Tour, Funktion, Führerschein, medizinische Ausbildung und Sprachen; Ausweis-, Adress-, Versicherungs- und Notfalldaten nicht.':R.type==='fz'?' Übernommen werden Kennzeichen, Art, Modell, Auflieger, Ausstattung, Vorschäden und Hinweise sowie Name, Telefon und Club der Person, die das Fahrzeug stellt; Adressen, Versicherungs- und Fahrzeugscheindaten nicht.':'');
   toast(what+' eingelesen.');}catch(err){var m2=$(msgId);if(m2)m2.innerHTML='<span class="err">'+esc(err.message||err)+'</span>';}}
function drawFzImp(){var host=$('fzimp');if(!host)return;var M=S.mf,has=M&&M.files&&M.files.fz,r=regionOf(),t=S.tour;
 var up='<input type="file" id="fzFile" class="vh" accept=".csv,text/csv,text/plain"><label for="fzFile" class="upl"><span class="stdot">'+i2('upload')+'</span><span class="stt"><b class="stn">'+(has?'Neue Fahrzeugliste einlesen':'Fahrzeugliste hochladen (CSV)')+'</b><span class="stm">Fahrzeugliste der WPK-Anmeldeseite. Art, Auflieger und Ausstattung werden übernommen.</span></span></label>';
 if(!has){host.innerHTML=up+'<p id="fzimpmsg" class="small" aria-live="polite"></p>';return;}
 var V=M.fz.filter(function(v){return v.l===r&&(!t||t==='*'||v.t===t);}),cur=r&&t?(t==='*'?'Alle Touren '+r:'Tour '+t):'';
 var h='<details class="fzimp"'+(V.length?' open':'')+'><summary><span class="stdot">'+i2('truck')+'</span><span class="stt"><b class="stn">Fahrzeugliste: '+plural(M.fz.length,'Fahrzeug','Fahrzeuge')+'</b><span class="stm">'+esc(M.files.fz)+' · Jahresbereinigung ab '+(M.year+1)+''+(cur?' · '+V.length+' in '+esc(cur):'')+'</span></span><span class="clchev" aria-hidden="true"></span></summary>';
 if(!cur)h+='<p class="small">Wähle unter „Konvoi“ Land und Tour. Dann erscheinen hier die Fahrzeuge der Tour.</p>';
 else if(!V.length)h+='<p class="small">Für '+esc(cur)+' ist in der Fahrzeugliste noch kein Fahrzeug eingetragen. Die Zuordnung änderst du unter „Mitfahrerliste“.</p>';
 else h+='<div class="fzil">'+V.map(function(v){var tl=v.htel?telIntl(v.htel,CC[v.hcc]||'49'):'';return '<div class="fzi"><span class="fzig">'+FZSVG[v.typ||'pkw']+'</span><span class="stt"><span class="mfnm"><span class="fzkz">'+esc(v.k)+'</span>'+(v.akz?'<span class="fzkz">'+esc(v.akz)+'</span>':'')+'</span>'
   +'<span class="stm">'+esc([v.mk||v.desc,v.anh,(t==='*'&&v.t)?v.t:''].filter(Boolean).join(' · '))+'</span>'+(function(){var x=fzRows().find(function(r0){return mfVK(String(r0.o.kz||'').split(' + ')[0])===mfVK(v.k);});var nm=x?[x.o.leiter].concat(splitNames(x.o.crew)).filter(Boolean):v.drv||[];return nm.length?'<span class="mfvi">'+(x?'Besatzung: ':'Fahrer laut Liste: ')+esc(nm.join(', '))+'</span>':'';})()
   +(v.hn?'<span class="mfx"><span class="mfvh">Gestellt von '+esc(v.hn)+'</span>'+(tl?'<a class="mftel" href="tel:'+esc(tl)+'">'+i2('phone')+esc(tl.replace(/^(\+\d{2})(\d{3})/,'$1 $2 '))+'</a>':'')+'</span>':'')
   +((v.tags||[]).length?'<span class="mfx">'+v.tags.map(function(x){return '<span class="mftag'+(/benötigt/.test(x)?' warn':'')+'">'+esc(x)+'</span>';}).join('')+'</span>':'')
   +(v.vs||v.note?'<details class="mfvd"><summary>'+(v.vs?'Vorschäden und Hinweise':'Hinweis')+'</summary>'+(v.vs?'<p><b>Vorschäden:</b> '+esc(v.vs)+'</p>':'')+(v.note?'<p>'+esc(v.note)+'</p>':'')+'</details>':'')+'</span></div>';}).join('')+'</div>'
  +'<button type="button" class="wbtn primary" id="fzimpApply">'+i2('truck')+'Fahrzeuge in die Planung übernehmen</button>';
 h+=up+'</details><p id="fzimpmsg" class="small" aria-live="polite"></p>';host.innerHTML=h;}
$('fzimp').addEventListener('change',async function(e){var t=e.target;if(t.id==='fzFile'&&t.files[0]){await mfLoadFile(t.files[0],'fzimpmsg');t.value='';}});
$('fzimp').addEventListener('click',function(e){var b=e.target.closest('#fzimpApply');if(!b)return;var res=mfApply(regionOf(),S.tour),msg=mfAfterApply(res);drawFzImp();var m=$('fzimpmsg');if(m)m.innerHTML='<span class="ok">'+esc(msg)+'</span>';toast(msg);});
$('mflbody').addEventListener('change',async function(e){var t=e.target,M=S.mf;
 if(t.id==='mfFile'&&t.files[0]){await mfLoadFile(t.files[0],'mflmsg');t.value='';return;}
 if(!M)return;var r=t.closest('[data-mp],[data-mv]');if(!r)return;
 if(r.dataset.mp){var p=M.p.find(function(x){return x.id===r.dataset.mp;});if(!p)return;if(t.dataset.mpt!=null){var lt=t.value.split('|');p.l=lt[0];p.t=lt[1]||'';p.auto=false;if(p.l&&!M.lands[p.l])M.lands[p.l]=[];}}
 else{var v=M.fz.find(function(x){return x.id===r.dataset.mv;});if(!v)return;if(t.dataset.mvtour!=null){var lt2=t.value.split('|');if(lt2[0])v.l=lt2[0];v.t=lt2[1]||'';v.auto=false;}if(t.dataset.mvd!=null){var di=+t.dataset.mvd||0,d2=v.drv.slice();d2[di]=t.value;v.drv=d2.filter(function(n,ix,a){return n&&a.indexOf(n)===ix;});}}
 var sy=SCR.scrollTop;touch('mitfahrer');drawTourSel();drawMfl();SCR.scrollTo(0,sy);});
$('mflbody').addEventListener('toggle',function(e){var d=e.target;if(d&&d.dataset&&d.dataset.otour)mfOpen[d.dataset.otour]=d.open;},true);
$('mflbody').addEventListener('input',function(e){var t=e.target;if(t.id==='mfNewT'){mfNewT=t.value;return;}if(t.dataset.mpn==null||!S.mf)return;var p=S.mf.p.find(function(x){return x.id===t.closest('[data-mp]').dataset.mp;});if(p){var old=p.n;p.n=t.value;S.mf.fz.forEach(function(v){v.drv=v.drv.map(function(n){return n===old?p.n:n;});});touch('mitfahrer');}});
$('mflbody').addEventListener('click',async function(e){var b=e.target.closest('button');if(!b)return;var M=S.mf;
 if(b.id==='mfTpl'){var blob=new Blob(['﻿'+MF_HEAD+'\r\n'],{type:'text/csv;charset=utf-8'}),m=$('mflmsg');var r=await saveBlob(blob,'WPK-Tourenplanung-Vorlage.csv');if(m)m.innerHTML=r;return;}
 if(b.id==='mfDel'){if(!mfDelAsk){mfDelAsk=true;drawMfl();setTimeout(function(){if(mfDelAsk){mfDelAsk=false;drawMfl();}},5000);return;}
  mfDelAsk=false;mfWipe();touch('mitfahrer','fahrzeuge','beitraege','konvoi');drawTourSel();drawFz();drawOhneFz();drawBeitr();drawK();renderRoadbook();drawMfl();toast('Mitfahrerliste und Namen gelöscht.');return;}
 if(!M)return;
 if(b.dataset.mkeep!=null){if(!mfKeepAsk){mfKeepAsk=true;drawMfl();setTimeout(function(){if(mfKeepAsk){mfKeepAsk=false;drawMfl();}},5000);return;}
  mfKeepAsk=false;var L=b.dataset.mkeep,before=M.p.length;mfKeepOnly(M,L);mfAuto(M,L);mfFilter.land=L;touch('mitfahrer');drawTourSel();drawMfl();toast('Nur '+L+' behalten, '+plural(before-M.p.length,'Person','Personen')+' anderer Länder entfernt.');return;}
 if(b.dataset.mland!=null){mfFilter.land=b.dataset.mland;mfNewT='';mfKeepAsk=false;drawMfl();return;}
 if(b.dataset.mauto!=null){var o={};o[b.dataset.mauto]=M.lands[b.dataset.mauto];var n=mfAuto({lands:o,p:M.p,fz:M.fz});touch('mitfahrer');drawTourSel();drawMfl();toast(plural(n,'Eintrag','Einträge')+' automatisch verteilt.');return;}
 if(b.dataset.mnew!=null){var l=b.dataset.mnew,nm=($('mfNewT').value||'').trim();if(!nm){$('mfNewT').focus();return;}if(!M.lands[l])M.lands[l]=[];if(mfToursOf(l).indexOf(nm)<0)M.lands[l].push(nm);mfNewT='';touch('mitfahrer');drawTourSel();drawMfl();toast('Tour „'+nm+'“ angelegt.');return;}
 if(b.dataset.mvt){var v=M.fz.find(function(x){return x.id===b.closest('[data-mv]').dataset.mv;});if(v){v.typ=b.dataset.mvt;touch('mitfahrer');drawMfl();}return;}
 if(b.dataset.mapply!=null){var res=mfApply(b.dataset.ml,b.dataset.mapply),msg=mfAfterApply(res);toast((b.dataset.mapply==='*'?'Alle Touren':'Tour '+b.dataset.mapply)+': '+msg);var m3=$('mflmsg');if(m3)m3.innerHTML='<span class="ok">'+esc(msg)+'</span> Unter „Fahrzeuge“ ordnest du die übrigen Personen den Fahrzeugen zu.';return;}});

/* ---------- Ladeliste aus Foto (Texterkennung im Browser) ---------- */
var LP_SEX=[['m',/(g[il1!|][rn][l1i!|tr]?s?|giri|6irl|m[äa]dchen|maedchen|m[äa]dels?|weibl\w*|female|fem|\bm)\b/],['j',/(b[o0][yvj]s?|bay|bor|jung(en|s|e)?|knaben?|m[äa]nnl\w*|male|\bj)\b/],['u',/(unisex|uni|neutral|gemischt|gem|mix|mixed|beide)\b/]];
var LP_AGE=[['k',/(\bk[il1]?[g6]a?\b|\bk[il1]ta\b|kinder ?garten|klein ?kind\w*|vorschul\w*|krippe|\bkids?\b|\b[0-5] ?[-–] ?[4-7]\b)/],['g',/(\b[g6][s5$]\b|grund ?schul\w*|schul ?kind\w*|\bschule\b|\bschool\b|primar\w*|\b[5-8] ?[-–] ?(9|10|11|12)\b)/],['t',/(\bt\b|teen\w*|jugend\w*|youth|[äa]ltere|\b(9|10|11|12|13) ?[-–] ?(14|15|16|17|18)\b)/]];
function lpNorm(s){s=' '+String(s||'').toLowerCase()+' ';s=s.replace(/[%×]/g,'x').replace(/[—–]/g,'-').replace(/(gir[lrt1i]|g[il1]rl|b[o0]y)(?=[a-z0-9])(?!s\b)/g,'$1 ').replace(/\b(pkg|pckg|pck|pkt|pak|stk|st[üu]ck|pakete?|p[äa]ckchen)\b\.?/g,' ').replace(/\bk ?6\b/g,'kg').replace(/\b6 ?s\b|\bg ?5\b/g,'gs');
 return s.replace(/(\d)\s*[xX](?=[^a-z]|$)/g,'$1x ').replace(/(\d)x(?=[a-zäöü])/g,'$1x ').replace(/(\d{2,4})\s*-(?=\s*[a-zäöü])/g,'$1x ').replace(/([a-zäöü])(\d)/g,'$1 $2').replace(/[;|]/g,',').replace(/\s+/g,' ')+' ';}
function lpFind(list,s){for(var i=0;i<list.length;i++)if(list[i][1].test(s))return list[i][0];return '';}
function lpParseCell(txt){var s=lpNorm(txt),out=[],sx='',ag='';
 s.split(/,| und | sowie | \+ /).forEach(function(seg){if(!seg.trim())return;var x=lpFind(LP_SEX,seg),a=lpFind(LP_AGE,seg),sn=seg.replace(/\b\d{1,2} ?[-–] ?\d{1,2}\b/g,' ');
  var m=sn.match(/(\d{1,4}) ?x/),n=m?+m[1]:0;if(!n){var nums=[],re=/(?:^|\s)(\d{1,4})(?=\s|$)/g,mm;while((mm=re.exec(sn)))nums.push(+mm[1]);var big=nums.filter(function(v){return v>=2;});n=(big.length?big[big.length-1]:nums[0])||0;}
  if(x)sx=x;if(a)ag=a;
  if(n&&n<1000&&(x||a))out.push({n:n,k:(sx||'?')+(ag||'?')});else if(n&&out.length)out.push({n:n,k:'??'});});
 return out;}
function lpCellBody(t){var l=String(t||'').split('\n').map(function(x){return x.trim();}).filter(function(x){return /[a-z0-9]{1}/i.test(x)&&x.replace(/[^a-z0-9]/gi,'').length>0;});
 while(l.length>1&&!/\d/.test(l[0])&&!lpFind(LP_SEX,lpNorm(l[0]))&&!lpFind(LP_AGE,lpNorm(l[0])))l.shift();
 if(l.length>1&&!lpFind(LP_SEX,lpNorm(l[0]))&&!/\d+ ?x/i.test(l[0]))return {id:lpId(l[0]),body:l.slice(1).join(' ')};return {id:'',body:l.join(' ')};}
function lpId(s){var m=String(s||'').match(/\b(x\s?[-–]?\s?\d{1,3}|\d{1,3})\b/i);var v=m?m[1].toUpperCase().replace(/^X\s?[-–]?\s?/,'X-'):'';return /^0+$/.test(v)?'':v;}
var LPF=null;
/* Texterkennung und PDF-Leser liegen unter lib/ (selbst ausgeliefert). Nur Rechenkern und Sprachdaten kommen in fester Version von jsDelivr. */
function lpOcrOpts(o){o=o||{};o.workerPath=new URL('lib/tesseract.worker.min.js',location.href).href;o.workerBlobURL=false;return o;}
function lpLoadLib(){return new Promise(function(res,rej){if(window.Tesseract)return res(window.Tesseract);var sc=document.createElement('script');sc.src='lib/tesseract.min.js';sc.onload=function(){window.Tesseract?res(window.Tesseract):rej(new Error('Texterkennung nicht geladen'));};sc.onerror=function(){rej(new Error('Die Texterkennung konnte nicht geladen werden. Bitte Internetverbindung prüfen.'));};document.head.appendChild(sc);});}
function lpImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){res(im);};im.onerror=function(){rej(new Error('Das Bild konnte nicht geöffnet werden.'));};im.src=u;});}
function lpPrep(im){var W=1300,H=Math.round((im.naturalHeight||im.height)*W/(im.naturalWidth||im.width)),cv=document.createElement('canvas');cv.width=W;cv.height=H;var cx=cv.getContext('2d');cx.drawImage(im,0,0,W,H);
 var d=cx.getImageData(0,0,W,H),p=d.data,g=new Float32Array(W*H),i;for(i=0;i<W*H;i++)g[i]=0.299*p[i*4]+0.587*p[i*4+1]+0.114*p[i*4+2];
 var R=Math.round(W/30),I=new Float64Array((W+1)*(H+1));for(var y=0;y<H;y++){var rs=0;for(var x=0;x<W;x++){rs+=g[y*W+x];I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+rs;}}
 var bg=new Float32Array(W*H);for(y=0;y<H;y++){var y0=Math.max(0,y-R),y1=Math.min(H,y+R+1);for(x=0;x<W;x++){var x0=Math.max(0,x-R),x1=Math.min(W,x+R+1);bg[y*W+x]=(I[y1*(W+1)+x1]-I[y0*(W+1)+x1]-I[y1*(W+1)+x0]+I[y0*(W+1)+x0])/((y1-y0)*(x1-x0))+1;}}
 var dark=new Uint8Array(W*H);for(i=0;i<W*H;i++){var v=Math.max(0,Math.min(255,g[i]/bg[i]*235));p[i*4]=p[i*4+1]=p[i*4+2]=v;dark[i]=g[i]<bg[i]*0.75?1:0;}
 cx.putImageData(d,0,0);return {cv:cv,W:W,H:H,dark:dark};}
function lpCells(P){var W=P.W,H=P.H,D=P.dark,L=Math.round(W/28),lm=new Uint8Array(W*H),x,y,i;
 var runs=function(get,len,lines,set){for(var a=0;a<lines;a++){var s=-1,gap=0,last=-1;for(var b=0;b<=len;b++){var on=b<len&&get(a,b);if(on){if(s<0)s=b;last=b;gap=0;}else if(s>=0){gap++;if(gap>2||b===len){if(last-s+1>=L)for(var c=s;c<=last;c++)set(a,c);s=-1;gap=0;}}}}};
 runs(function(a,b){return D[a*W+b];},W,H,function(a,b){lm[a*W+b]=1;});runs(function(a,b){return D[b*W+a];},H,W,function(a,b){lm[b*W+a]=1;});
 var lm2=new Uint8Array(W*H);for(y=0;y<H;y++)for(x=0;x<W;x++)if(lm[y*W+x])for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++){var yy=y+dy,xx=x+dx;if(yy>=0&&yy<H&&xx>=0&&xx<W)lm2[yy*W+xx]=1;}
 var lab=new Int32Array(W*H),st=new Int32Array(W*H),cells=[],n=0;
 for(i=0;i<W*H;i++){if(lm2[i]||lab[i])continue;n++;var sp=0,x0=W,y0=H,x1=0,y1=0,area=0,edge=false;st[sp++]=i;lab[i]=n;
  while(sp){var q=st[--sp],qy=(q/W)|0,qx=q-qy*W;area++;if(qx<x0)x0=qx;if(qx>x1)x1=qx;if(qy<y0)y0=qy;if(qy>y1)y1=qy;if(qx===0||qy===0||qx===W-1||qy===H-1)edge=true;
   var nb=[q-1,q+1,q-W,q+W];for(var k=0;k<4;k++){var r2=nb[k];if(r2<0||r2>=W*H)continue;if((k===0&&qx===0)||(k===1&&qx===W-1))continue;if(!lm2[r2]&&!lab[r2]){lab[r2]=n;st[sp++]=r2;}}}
  var w=x1-x0+1,h=y1-y0+1;if(edge||w<W*0.08||h<H*0.02||w>W*0.9||area<0.6*w*h)continue;cells.push({x0:x0,y0:y0,x1:x1,y1:y1,w:w,h:h});}
 return cells;}
function lpGrid(cells,W){var big=cells.filter(function(c){return c.w>W*0.45;}),sm=cells.filter(function(c){return c.w<=W*0.45;}).sort(function(a,b){return (a.y0+a.y1)-(b.y0+b.y1);}),rows=[];
 sm.forEach(function(c){var cy=(c.y0+c.y1)/2;if(rows.length&&Math.abs(cy-rows[rows.length-1].y)<c.h*0.5)rows[rows.length-1].c.push(c);else rows.push({y:cy,c:[c]});});
 rows.forEach(function(r){r.c.sort(function(a,b){return a.x0-b.x0;});});
 var full=rows.filter(function(r){return r.c.length===PR;});if(!full.length)return {big:big,rows:[]};
 var cols=[0,1,2].map(function(j){return full.reduce(function(s,r){return s+(r.c[j].x0+r.c[j].x1)/2;},0)/full.length;}),cw=full[0].c[0].w;
 var first=rows.indexOf(full[0]),last=rows.lastIndexOf(full[full.length-1]),out=[];
 rows.slice(first,last+1).forEach(function(r){var slot=[null,null,null];r.c.forEach(function(c){var cx=(c.x0+c.x1)/2,bi=0;for(var j=1;j<3;j++)if(Math.abs(cx-cols[j])<Math.abs(cx-cols[bi]))bi=j;if(Math.abs(cx-cols[bi])<cw*0.5&&!slot[bi])slot[bi]=c;});if(slot.some(Boolean))out.push(slot);});
 return {big:big,rows:out};}
function lpCrop(P,c,sc,o){o=o||{};var pad=2,top=Math.round((c.y1-c.y0)*(o.top||0)),w=c.x1-c.x0-2*pad,h=c.y1-c.y0-2*pad-top,cv=document.createElement('canvas');cv.width=Math.round(w*sc);cv.height=Math.round(h*sc);var cx=cv.getContext('2d');cx.imageSmoothingQuality='high';cx.drawImage(P.cv,c.x0+pad,c.y0+pad+top,w,h,0,0,cv.width,cv.height);
 if(o.bin){var d=cx.getImageData(0,0,cv.width,cv.height),q=d.data;for(var i=0;i<q.length;i+=4){var v=q[i]>o.bin?255:0;q[i]=q[i+1]=q[i+2]=v;}cx.putImageData(d,0,0);}return cv;}
function lpThumb(im,c,W){var s=(im.naturalWidth||im.width)/W,cv=document.createElement('canvas'),w=(c.x1-c.x0)*s,h=(c.y1-c.y0)*s,f=Math.min(1,360/w);cv.width=Math.round(w*f);cv.height=Math.round(h*f);cv.getContext('2d').drawImage(im,c.x0*s,c.y0*s,w,h,0,0,cv.width,cv.height);return cv.toDataURL('image/jpeg',0.8);}
function lpMsg(h){var m=$('lpmsg');if(m)m.innerHTML=h;}
var LP_PLATE=/\b([A-ZÄÖÜ]{1,3})[ -]([A-Z]{1,2})[ -]?(\d{1,4}[A-Z]?)\b/g;
function lpMeta(tx,R){tx=String(tx||'');var m,re=new RegExp(LP_PLATE.source,'g'),last=function(t,ws){return Math.max.apply(null,ws.map(function(w){return t.lastIndexOf(w);}));};
 while((m=re.exec(tx))){if(/^(KG|GS|ID|PKG|X|NR)$/.test(m[1])||/^(KG|GS|ID)$/.test(m[2]))continue;var pl=m[1]+' '+m[2]+' '+m[3];if(pl===R.zug||pl===R.aufl)continue;
  var pre=tx.slice(Math.max(0,m.index-90),m.index).toLowerCase(),ia=last(pre,['aufl','trailer','anhänger','anhaenger']),iz=last(pre,['zugm','truck','lkw','zugfahrzeug','sattelzug']);
  if(ia>iz){if(!R.aufl)R.aufl=pl;}else if(iz>ia){if(!R.zug)R.zug=pl;}else if(!R.zug)R.zug=pl;else if(!R.aufl)R.aufl=pl;}
 var sm=tx.match(/(?:summe|overall|gesamt|total)[^\n\d]{0,25}(\d[\d.]{1,6})/i);if(sm&&!R.summe)R.summe=+sm[1].replace(/\D/g,'');}
function lpRows(tx){var out=[];String(tx||'').split('\n').forEach(function(l){var m=l.match(/^[^a-z0-9\u00c0-\u024f\u0131]{0,3}((?:x\s?-?\s?)?\d{1,3})\s*[|.,:]?\s+(\d{1,4})\b(.*)$/i);if(!m)return;var r=lpNorm(m[3]),x=lpFind(LP_SEX,r),a=lpFind(LP_AGE,r),n=+m[2];if(!x||!a||!n||n>=1000)return;out.push({id:lpId(m[1]),n:n,k:x+a,raw:l.trim()});});return out;}
function lpCols(cells,W){var xs=cells.map(function(c){return (c.x0+c.x1)/2;}).sort(function(a,b){return a-b;}),cols=[];xs.forEach(function(x){var l=cols[cols.length-1];if(l&&x-l.m<W*0.05){l.s+=x;l.n++;l.m=l.s/l.n;}else cols.push({s:x,n:1,m:x});});return cols.filter(function(c){return c.n>=3;}).map(function(c){return c.m;});}
var LP_LID=/(palett|\bid\b|stellpl|\bnr\b|platz)/,LP_LN=/(menge|anzahl|amount|st[üu]ck|stk|pkg|anz)/,LP_LK=/(sorte|inhalt|content|\bart\b|typ|kategorie)/;
async function lpSchema(P,cells,ocr){var sm=cells.filter(function(c){return c.w<=P.W*0.45;});if(sm.length<12)return null;var cols=lpCols(sm,P.W);if(cols.length!==PR+1)return null;
 sm.sort(function(a,b){return (a.y0+a.y1)-(b.y0+b.y1);});var rows=[];sm.forEach(function(c){var cy=(c.y0+c.y1)/2;if(rows.length&&Math.abs(cy-rows[rows.length-1].y)<c.h*0.5)rows[rows.length-1].c.push(c);else rows.push({y:cy,c:[c]});});
 rows.forEach(function(r){r.s=[];r.c.forEach(function(c){var cx=(c.x0+c.x1)/2,bi=0;for(var j=1;j<cols.length;j++)if(Math.abs(cx-cols[j])<Math.abs(cx-cols[bi]))bi=j;r.s[bi]=c;});});
 var lab=function(t){t=lpNorm(t);return LP_LID.test(t)?'id':LP_LN.test(t)?'n':LP_LK.test(t)?'k':'';};
 var r0=rows.find(function(r){return r.s[0]&&r.s[PR];});if(!r0)return null;var lc=lab(await ocr(lpCrop(P,r0.s[PR],1.5),'7'))?PR:lab(await ocr(lpCrop(P,r0.s[0],1.5),'7'))?0:-1;if(lc<0)return null;
 var dc=lc===0?[1,2,3]:[0,1,2],blocks=[],cur=null;
 var tys=[];for(var i=0;i<rows.length;i++)tys.push(rows[i].s[lc]?lab(await ocr(lpCrop(P,rows[i].s[lc],1.5),'7')):'');
 for(i=0;i<rows.length;i++)if(!tys[i]&&tys[i+1]==='n')tys[i]='id';
 var pick=function(r){return dc.map(function(j){return r.s[j]||null;});};
 for(i=0;i<rows.length;i++){var ty=tys[i];if(ty==='id'){cur={id:pick(rows[i]),n:[],k:[]};blocks.push(cur);}else if(ty){if(!cur||cur[ty].length){cur={id:[null,null,null],n:[],k:[]};blocks.push(cur);}cur[ty]=pick(rows[i]);}}
 return blocks.length?{blocks:blocks,top:Math.min.apply(null,sm.map(function(c){return c.y0;}))}:null;}
function lpUnion(a){a=a.filter(Boolean);return {x0:Math.min.apply(null,a.map(function(c){return c.x0;})),y0:Math.min.apply(null,a.map(function(c){return c.y0;})),x1:Math.max.apply(null,a.map(function(c){return c.x1;})),y1:Math.max.apply(null,a.map(function(c){return c.y1;}))};}
function lpPdfLib(){if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);var b=new URL('lib/',location.href).href;return import(b+'pdf.min.js').then(function(m){m.GlobalWorkerOptions.workerSrc=b+'pdf.worker.min.js';window.pdfjsLib=m;return m;},function(){throw new Error('Der PDF-Leser konnte nicht geladen werden. Bitte Internetverbindung prüfen.');});}
async function lpPdfPages(file,stat){var lib=await lpPdfLib(),doc=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise,out=[],n=Math.min(doc.numPages,8);
 for(var i=1;i<=n;i++){stat('PDF-Seite '+i+' von '+n+' wird geöffnet …',0.03+0.05*i/n);var pg=await doc.getPage(i),v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:Math.min(4,1700/v0.width)}),cv=document.createElement('canvas');cv.width=Math.round(v.width);cv.height=Math.round(v.height);
  var cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:cx,viewport:v}).promise;
  var tc=await pg.getTextContent(),it=tc.items.filter(function(t){return t.str&&t.str.trim();}).map(function(t){return {s:t.str,x:t.transform[4],y:t.transform[5],w:t.width||0};}),lines=[];
  it.sort(function(a,b){return b.y-a.y||a.x-b.x;}).forEach(function(t){var l=lines[lines.length-1];if(l&&Math.abs(l.y-t.y)<3)l.t.push(t);else lines.push({y:t.y,t:[t]});});
  lines.forEach(function(l){l.t.sort(function(a,b){return a.x-b.x;});});
  out.push({cv:cv,lines:it.length?lines:null,chars:it.reduce(function(s,t){return s+t.s.trim().length;},0)});}
 return out;}
function lpTextSchema(lines){var lab=function(t){t=lpNorm(t);return LP_LID.test(t)?'id':LP_LN.test(t)?'n':LP_LK.test(t)?'k':'';};var blocks=[],cur=null,cols=null;
 lines.forEach(function(l){var lb=l.t.filter(function(t){return lab(t.s);}),ty=lb.length===1?lab(lb[0].s):'';if(!ty)return;var d=l.t.filter(function(t){return t!==lb[0];});
  if(ty==='id'){if(d.length&&(!cols||d.length>cols.length))cols=d.map(function(t){return t.x+t.w/2;});cur={id:d,n:[],k:[]};blocks.push(cur);}else if(cur&&!cur[ty].length)cur[ty]=d;});
 if(!blocks.length||!cols)return null;var slot=function(arr){var s=[];arr.forEach(function(t){var cx=t.x+t.w/2,bi=0;for(var j=1;j<cols.length;j++)if(Math.abs(cx-cols[j])<Math.abs(cx-cols[bi]))bi=j;s[bi]=(s[bi]?s[bi]+' ':'')+t.s;});return s;};
 return blocks.map(function(b){return {id:slot(b.id),n:slot(b.n),k:slot(b.k)};});}
function lpEmptyLk(k){var P=S.paletten&&S.paletten[k];return !P||!Object.keys(P).some(function(p){return sumObj(P[p]&&P[p].pk||{});});}
function lpLkObj(k){return lkwList().find(function(x){return lkwKey(x)===k;})||null;}
function lpTours(){var r=regionOf();if(!r)return [];return typeof mfToursOf==='function'?mfToursOf(r):(TOURS[r]||[]);}
function lpNeedTour(R){if(!R.lk||!lpTours().length)return false;if(R.lk==='__new')return true;var o=lpLkObj(R.lk);return !!(o&&!o.o.tour);}
function lpDefTour(R){var o=R.lk&&R.lk!=='__new'?lpLkObj(R.lk):null;R.tour=o&&o.o.tour?o.o.tour:(S.tour&&S.tour!=='*'?S.tour:'');}
function lpPickLk(R){var L=lkwList(),hit=L.find(function(x){var kz=String(x.o.kz||'').split('+').map(mfVK);return (R.zug&&kz.indexOf(mfVK(R.zug))>=0)||(R.aufl&&kz.indexOf(mfVK(R.aufl))>=0);});
 R.hit=!!hit;if(hit)R.lk=lkwKey(hit);else if(!L.length)R.lk='__new';else if(L.length===1)R.lk=lkwKey(L[0]);else R.lk=null;lpDefTour(R);}
function lpFromRows(rows,name){var txt=rows.map(function(r){return r.map(function(c){return String(c==null?'':c).trim();}).filter(Boolean).join(' ');}).join('\n'),pr=lpRows(txt);if(pr.length<2)return false;
 var R={file:name,zug:'',aufl:'',summe:0,cells:[],lk:'',mode:'set',img:'',pdf:false,pages:1};lpMeta(txt,R);
 var seen={};pr.forEach(function(r,i){var k=r.id+'|'+r.n+r.k;if(r.id&&seen[k])return;seen[k]=1;R.cells.push({p:0,id:r.id,raw:r.raw,items:[{n:r.n,k:r.k}],thumb:'',ok:true,key:'z'+i});});
 lpPickLk(R);R.mode=sumObj(S.bestand)?'add':'set';LPF=R;drawLpf();var b=$('lpfoto');if(b&&b.scrollIntoView)b.scrollIntoView({behavior:'smooth',block:'start'});return true;}
async function lpRun(file){var box=$('lpfoto');LPF=null;box.innerHTML='<div class="lpbusy"><div class="lpbar"><i id="lpbar" style="width:3%"></i></div><p class="small" id="lpstat">Datei wird vorbereitet …</p></div>';
 var stat=function(t,f){var s=$('lpstat');if(s)s.textContent=t;var b=$('lpbar');if(b&&f!=null)b.style.width=Math.round(f*100)+'%';};
 var tick=function(){return new Promise(function(r){setTimeout(r,20);});};
 try{var isPdf=/pdf$/i.test(file.type)||/\.pdf$/i.test(file.name),pages=[];
  if(isPdf)pages=await lpPdfPages(file,stat);else pages=[{cv:await lpImg(file),lines:null,chars:0}];
  if(!pages.length)throw new Error('Die Datei enthält keine Seiten.');
  var R={file:file.name,zug:'',aufl:'',summe:0,cells:[],lk:'',mode:'set',img:'',pdf:isPdf,pages:pages.length},rows=[],schemas=[],photo=[];
  var c0=pages[0].cv;if(isPdf){var tw=Math.min(1,240/c0.width),tc=document.createElement('canvas');tc.width=Math.round(c0.width*tw);tc.height=Math.round(c0.height*tw);tc.getContext('2d').drawImage(c0,0,0,tc.width,tc.height);R.img=tc.toDataURL('image/jpeg',0.8);}else R.img=URL.createObjectURL(file);
  var wk=null,T=null,psmNow='6',ocr=async function(cv,psm){psm=psm||'6';if(!wk){stat('Texterkennung wird geladen (beim ersten Mal einige MB) …',0.1);T=await lpLoadLib();wk=await T.createWorker('deu+eng',1,lpOcrOpts({logger:function(m){if(m&&m.status&&/load|init/.test(m.status)&&m.progress!=null)stat('Texterkennung wird geladen … '+Math.round(m.progress*100)+' %',0.1+m.progress*0.1);}}));psmNow='';}
   if(psm!==psmNow){try{await wk.setParameters({tessedit_pageseg_mode:psm});}catch(e){}psmNow=psm;}var r=await wk.recognize(cv);return r&&r.data&&r.data.text||'';};
  for(var pi=0;pi<pages.length;pi++){var pgx=pages[pi],pf=function(f){return (pi+f)/pages.length;},pl=pages.length>1?'Seite '+(pi+1)+': ':'';
   if(pgx.lines&&pgx.chars>=30){var txt=pgx.lines.map(function(l){return l.t.map(function(t){return t.s;}).join(' ');}).join('\n');lpMeta(txt,R);rows=rows.concat(lpRows(txt));var ts=lpTextSchema(pgx.lines);if(ts)schemas.push({text:ts});continue;}
   stat(pl+'Tabelle wird gesucht …',0.1+0.85*pf(0));await tick();var P=lpPrep(pgx.cv),cells=lpCells(P),G=lpGrid(cells,P.W);
   if(G.rows.filter(function(r){return r.filter(Boolean).length===PR;}).length>=3){
    for(var b=0;b<G.big.length;b++)lpMeta(await ocr(lpCrop(P,G.big[b],1.2)),R);
    var ink=function(c){var n=0,a=0,m=6;for(var y=c.y0+m;y<=c.y1-m;y++)for(var x=c.x0+m;x<=c.x1-m;x++){a++;n+=P.dark[y*P.W+x];}return a?n/a:0;};
    var all=[];G.rows.forEach(function(r,ri){r.forEach(function(c,ci){if(c&&ink(c)>=0.01)all.push({p:ri*PR+ci+1,c:c});});});
    for(var i=0;i<all.length;i++){stat(pl+'Stellplatz '+(i+1)+' von '+all.length+' wird gelesen …',0.2+0.78*pf(i/all.length));var a=all[i],items=[],id='',raw='';
     var V=[[1.5,{},'6'],[1,{top:0.42,bin:120},'7'],[1,{top:0.42},'7'],[1,{bin:140},'6'],[2,{top:0.42},'7'],[1,{},'6']],votes={},order=[],best=null;
     for(var t=0;t<V.length;t++){var tx=await ocr(lpCrop(P,a.c,V[t][0],V[t][1]),V[t][2]),full=!V[t][1].top,cb=full?lpCellBody(tx):{id:'',body:tx.replace(/\n/g,' ')},all0=lpParseCell(cb.body),it=all0.filter(function(x){return x.k.indexOf('?')<0;});
      if(full&&!raw)raw=tx;if(cb.id&&!id)id=cb.id;if(!it.length)continue;var key=it.map(function(x){return x.n+x.k;}).join(',');var odd=all0.length>it.length||it.some(function(x){return x.n>=300;});if(!votes[key]){votes[key]={n:0,it:it,tx:tx,odd:odd};order.push(key);}if(odd){votes[key].odd=true;continue;}votes[key].n++;
      if(votes[key].n>=2){best=key;break;}}
     if(!best&&order.length){best=order.reduce(function(b,k){return votes[k].n>votes[b].n?k:b;},order[0]);}
     if(best){items=votes[best].it;if(!raw)raw=votes[best].tx;}var sure=!!best&&votes[best].n>=2&&!votes[best].odd;
     photo.push({p:a.p,id:items.length?id:'',raw:raw.replace(/\s+/g,' ').trim(),items:items,thumb:lpThumb(pgx.cv,a.c,P.W),ok:items.length>0&&sure});}
    continue;}
   stat(pl+'Packschema wird gesucht …',0.1+0.85*pf(0.1));var sc=await lpSchema(P,cells,ocr);
   if(sc){schemas.push({P:P,cv:pgx.cv,blocks:sc.blocks});if(sc.top>20)lpMeta(await ocr(lpCrop(P,{x0:0,y0:0,x1:P.W-1,y1:sc.top},1)),R);continue;}
   stat(pl+'Liste wird gelesen …',0.1+0.85*pf(0.3));var tx2=await ocr(isPdf?pgx.cv:P.cv,'6');lpMeta(tx2,R);var rr=lpRows(tx2);rows=rows.concat(rr);
   if(!rr.length)tx2.split('\n').forEach(function(l){var it=lpParseCell(l).filter(function(x){return x.k.indexOf('?')<0;});if(it.length)photo.push({p:0,id:'',raw:l.trim(),items:it,thumb:'',ok:false});});}
  var uq={};rows=rows.filter(function(r){var k=r.id+'|'+r.n+r.k;if(r.id&&uq[k])return false;uq[k]=1;return true;});var byId={},dup={};rows.forEach(function(r){if(!r.id)return;if(byId[r.id]&&(byId[r.id].n!==r.n||byId[r.id].k!==r.k))dup[r.id]=1;else byId[r.id]=r;});Object.keys(dup).forEach(function(k){delete byId[k];});var placed=[],seen={};
  for(var si=0;si<schemas.length;si++){var S2=schemas[si],nb=S2.text?S2.text.length:S2.blocks.length;
   for(var bi=0;bi<nb;bi++)for(var ci=0;ci<PR;ci++){var p=bi*PR+ci+1;if(p>PL||seen[p])continue;stat('Packschema: Stellplatz '+p+' wird gelesen …',0.9+0.08*p/PL);
    var idT='',nT='',kT='',th='';if(S2.text){var tb=S2.text[bi];idT=tb.id[ci]||'';nT=tb.n[ci]||'';kT=tb.k[ci]||'';}
    else{var bl=S2.blocks[bi],cI=bl.id[ci],cN=bl.n[ci],cK=bl.k[ci];if(!cI&&!cN)continue;idT=cI?await ocr(lpCrop(S2.P,cI,2,{bin:120}),'7'):'';th=lpThumb(S2.cv,lpUnion([cI,cN,cK]),S2.P.W);}
    var pid=lpId(idT),row=pid&&byId[pid],items=[],ok=false,note='';
    if(row){items=[{n:row.n,k:row.k}];ok=true;row.used=true;if(!S2.text&&S2.blocks[bi].n[ci]){nT=await ocr(lpCrop(S2.P,S2.blocks[bi].n[ci],1.5),'7');var nv=String(nT).match(/\d{1,4}/);if(nv&&+nv[0]!==row.n){ok=false;note='Im Packschema steht '+nv[0]+', in der Liste '+row.n+'.';}}}
    else{if(!S2.text){var bl2=S2.blocks[bi];nT=bl2.n[ci]?await ocr(lpCrop(S2.P,bl2.n[ci],1.5),'7'):'';kT=bl2.k[ci]?await ocr(lpCrop(S2.P,bl2.k[ci],1.5),'7'):'';}
     if(!pid&&!/\d/.test(nT))continue;var nn=String(nT).match(/\d{1,4}/),kk=lpNorm(kT),x=lpFind(LP_SEX,kk),ag=lpFind(LP_AGE,kk);
     var cand=nn?rows.filter(function(r){return !r.used&&r.n===+nn[0]&&(!x||!ag||r.k===x+ag)&&(!pid||!byId[pid]);}):[];
     if(cand.length===1&&!pid){var r1=cand[0];r1.used=true;pid=r1.id;items=[{n:r1.n,k:r1.k}];ok=true;note='Palettennummer nicht lesbar, über Menge und Sorte zugeordnet.';}
     else{if(nn&&+nn[0]>0)items=[{n:+nn[0],k:(x||'?')+(ag||'?')}];ok=!!(nn&&x&&ag&&+nn[0]<300&&(S2.text||!rows.length));}}
    seen[p]=1;placed.push({p:p,id:pid,raw:(idT+' '+nT+' '+kT).replace(/\s+/g,' ').trim(),items:items,thumb:th,ok:ok,note:note});}}
  photo.forEach(function(c){if(c.p&&seen[c.p])return;if(c.p)seen[c.p]=1;placed.push(c);});
  var pos=placed.some(function(c){return c.p;});
  rows.forEach(function(r){if(pos&&r.used)return;placed.push({p:0,id:r.id,raw:r.raw,items:[{n:r.n,k:r.k}],thumb:'',ok:!pos&&!dup[r.id],note:dup[r.id]?'Diese Palettennummer wurde mehrfach mit anderen Werten gelesen.':pos?'Steht in der Liste, aber nicht im Packschema.':''});});
  placed.forEach(function(c){if(!c.items.length)c.items=[{n:0,k:'??'}];});placed.sort(function(a,b){return (a.p||999)-(b.p||999);});placed.forEach(function(c,i){c.key=c.p?String(c.p):'z'+i;});R.cells=placed;
  if(wk)await wk.terminate();
  if(!R.cells.length)throw new Error('In der Datei wurden keine Päckchen gefunden. Bitte die Ladeliste von Hand eintragen.');
  lpPickLk(R);
  R.mode=sumObj(S.bestand)?'add':'set';
  LPF=R;drawLpf();}catch(err){box.innerHTML='<p class="err">'+esc(err.message||String(err))+'</p>';}}
function lpTotals(){var o={};if(!LPF)return o;LPF.cells.forEach(function(c){c.items.forEach(function(i){if(i.k.indexOf('?')<0)o[i.k]=(o[i.k]||0)+num(i.n);});});return o;}
var LP_KS=[];SX.forEach(function(x){AG.forEach(function(a){LP_KS.push([x[0]+a[0],x[1]+' · '+a[1].split(' ')[0]]);});});
function lpItemRow(c,j,it){return '<div class="lpit"><input type="number" min="0" inputmode="numeric" data-lpn="'+c.key+'|'+j+'" value="'+(it.n||'')+'" aria-label="Anzahl"><select data-lpk="'+c.key+'|'+j+'" aria-label="Art">'+(it.k.indexOf('?')>=0?'<option value="">– Art wählen –</option>':'')+LP_KS.map(function(k){return '<option value="'+k[0]+'"'+(k[0]===it.k?' selected':'')+'>'+esc(k[1])+'</option>';}).join('')+'</select><button type="button" class="bx" data-lpdel="'+c.key+'|'+j+'" aria-label="Eintrag entfernen">×</button></div>';}
function lpCellHtml(c){return '<div class="lpc'+(c.ok?'':' bad')+'" data-lpc="'+c.key+'">'+(c.thumb?'<img src="'+c.thumb+'" alt="Ausschnitt Stellplatz '+c.p+'">':'')+'<div class="lpcb"><div class="lpch"><b>'+(c.p?'Stellplatz '+c.p:'Ohne Stellplatz')+'</b>'+(c.id?'<span class="mftag">Palette '+esc(c.id)+'</span>':'')+(c.ok?'':'<span class="mftag warn">bitte prüfen</span>')+'</div>'+(c.note?'<p class="small">'+esc(c.note)+'</p>':'')
 +c.items.map(function(it,j){return lpItemRow(c,j,it);}).join('')+'<button type="button" class="baddl" data-lpadd="'+c.key+'"><span class="stins">+</span>Eintrag</button></div></div>';}
function drawLpf(){var box=$('lpfoto');if(!box)return;var R=LPF;if(!R){box.innerHTML='';return;}var tot=lpTotals(),sum=sumObj(tot),L=lkwList(),bad=R.cells.filter(function(c){return !c.ok;}),good=R.cells.filter(function(c){return c.ok;});
 var unp=R.cells.filter(function(c){return !c.p&&c.items.some(function(i){return i.k.indexOf('?')<0&&num(i.n);});}).length,diff=R.summe?sum-R.summe:null,none=!R.cells.some(function(c){return c.items.some(function(i){return i.k.indexOf('?')<0&&i.n;});});
 var h='<div class="lpres"><div class="lprh"><img src="'+R.img+'" alt="Vorschau der Ladeliste"><span class="stt"><b class="stn">'+(R.cells.some(function(c){return c.p;})?plural(R.cells.length,'Stellplatz','Stellplätze')+(none?' gefunden':' erkannt'):plural(R.cells.length,'Palette','Paletten')+' erkannt')+'</b><span class="stm">'+(R.zug?'Zugmaschine '+esc(R.zug):'')+(R.aufl?' · Auflieger '+esc(R.aufl):'')+'</span></span></div>'
  +'<div class="lpsum'+(diff?' warn':diff===0?' ok':'')+'"><b>'+sum.toLocaleString('de-DE')+' Päckchen</b>'+(R.summe?(diff===0?' · stimmt mit der Summe in der Liste überein ✓':' · in der Liste steht '+R.summe.toLocaleString('de-DE')+' ('+(diff>0?'+':'')+diff+')'):'')+'</div>'
  +'<div class="scroll">'+grid('data-lpt',null,tot).replace(/<input /g,'<input readonly tabindex="-1" ')+'</div>';
  if(bad.length)h+='<h4 class="gh">Bitte prüfen ('+bad.length+')</h4>'+(none?'<p class="small">Die Texterkennung konnte hier nichts sicher lesen. Das passiert vor allem bei Handschrift. Die belegten Stellplätze sind gefunden: Trage Anzahl und Art anhand der Ausschnitte ein.</p>':'')+'<p class="small"'+(none?' hidden':'')+'>Diese Einträge konnten nicht sicher gelesen werden, etwa wegen Handschrift oder Durchstreichungen. Vergleiche die Werte mit dem Ausschnitt und ergänze, was fehlt.</p>'+bad.map(lpCellHtml).join('');
 if(good.length)h+='<details class="lpgood"'+(bad.length?'':' open')+'><summary>Erkannt ('+good.length+') – zum Prüfen aufklappen</summary>'+good.map(lpCellHtml).join('')+'</details>';
 var lkO=lpLkObj(R.lk),needT=lpNeedTour(R),TT=lpTours(),pl=[R.zug,R.aufl].filter(Boolean).join(' + ');
 h+='<div class="lpq"><h4 class="lpqh">Welchem Lkw gehört diese Ladung?</h4>'+(R.hit?'<p class="small ok">Lkw über das Kennzeichen erkannt.</p>':R.zug?'<p class="small">Kein Lkw mit dem Kennzeichen '+esc(R.zug)+' in der Planung gefunden.</p>':'')
  +'<div class="lplks" role="radiogroup" aria-label="Lkw wählen">'+L.map(function(x){var k=lkwKey(x);return '<button type="button" role="radio" data-lplk="'+k+'" aria-checked="'+(k===R.lk)+'">'+FZSVG.lkw+'<span><b>'+esc(x.o.ruf||x.lab)+'</b><small>'+esc([x.o.kz,x.o.tour?'Tour '+x.o.tour:'ohne Tour'].filter(Boolean).join(' · '))+(lpEmptyLk(k)?'':' · Ladeplan wird ersetzt')+'</small></span></button>';}).join('')
  +'<button type="button" role="radio" data-lplk="__new" aria-checked="'+(R.lk==='__new')+'"><span class="lpplus">+</span><span><b>Neuen Lkw anlegen</b><small>'+esc(pl||'ohne Kennzeichen')+'</small></span></button>'
  +'<button type="button" role="radio" class="lpnone" data-lplk="" aria-checked="'+(R.lk==='')+'"><span><b>Keinem Lkw zuordnen</b><small>nur in die Ladeliste</small></span></button></div>'
  +(needT?'<label for="lptour" class="lpqh2">Zu welcher Tour gehört '+(R.lk==='__new'?'der neue Lkw':esc(lkO?(lkO.o.ruf||lkO.lab):'der Lkw'))+'?</label><select id="lptour"><option value="">Bitte Tour wählen</option>'+TT.map(function(t){return '<option'+(t===R.tour?' selected':'')+'>'+esc(t)+'</option>';}).join('')+'</select>':'')
  +(unp&&R.lk?'<p class="small">'+plural(unp,'Palette steht','Paletten stehen')+' ohne Stellplatz in der Liste. Sie werden auf die freien Stellplätze verteilt, vorne beginnend.</p>':'')+'</div>'
  +(sumObj(S.bestand)?'<div class="seg lpmode" role="group" aria-label="Ladeliste"><button type="button" data-lpmode="add" aria-pressed="'+(R.mode==='add')+'">Zur Ladeliste addieren</button><button type="button" data-lpmode="set" aria-pressed="'+(R.mode==='set')+'">Ladeliste ersetzen</button></div>':'')
  +(R.lk==null||(needT&&!R.tour)?'<p class="small warn">'+(needT&&!R.tour?'Bitte noch die Tour wählen.':'Bitte wähle den Lkw.')+'</p>':'')+'<div class="vbtns"><button type="button" id="lpno">Verwerfen</button><button type="button" class="primary" id="lpok"'+(sum&&!(needT&&!R.tour)&&R.lk!=null?'':' disabled')+'>Übernehmen</button></div></div>';
 box.innerHTML=h;}
function lpCellOf(t){var a=(t.dataset.lpn||t.dataset.lpk||t.dataset.lpdel||'').split('|');return {c:LPF.cells.find(function(c){return c.key===a[0];}),j:+a[1]};}
$('lpfoto').addEventListener('input',function(e){var t=e.target;if(!LPF||!t.dataset.lpn)return;var o=lpCellOf(t);if(!o.c)return;o.c.items[o.j].n=Math.max(0,Math.round(num(t.value)));lpRefreshTotals();});
$('lpfoto').addEventListener('change',function(e){var t=e.target;if(!LPF)return;if(t.id==='lptour'){LPF.tour=t.value;drawLpf();return;}if(!t.dataset.lpk)return;var o=lpCellOf(t);if(!o.c)return;o.c.items[o.j].k=t.value||'??';o.c.ok=true;lpRefreshTotals();});
function lpRefreshTotals(){var tot=lpTotals(),sum=sumObj(tot);LP_KS.forEach(function(k){var i=$('data-lpt-'+k[0]);if(i)i.value=num(tot[k[0]])||'';});var s=document.querySelector('.lpsum b');if(s)s.textContent=sum.toLocaleString('de-DE')+' Päckchen';var ok=$('lpok');if(ok)ok.disabled=!sum;
 var ls=document.querySelector('.lpsum');if(ls&&LPF.summe){var diff=sum-LPF.summe;ls.className='lpsum'+(diff?' warn':' ok');ls.lastChild.textContent=diff===0?' · stimmt mit der Summe in der Liste überein ✓':' · in der Liste steht '+LPF.summe.toLocaleString('de-DE')+' ('+(diff>0?'+':'')+diff+')';}}
$('lpfoto').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!LPF)return;
 if(b.dataset.lpdel){var o=lpCellOf(b);o.c.items.splice(o.j,1);drawLpf();return;}
 if(b.dataset.lpadd){var c=LPF.cells.find(function(x){return x.key===b.dataset.lpadd;});c.items.push({n:0,k:'??'});drawLpf();var ins=document.querySelectorAll('[data-lpc="'+c.key+'"] [data-lpn]');if(ins.length)ins[ins.length-1].focus();return;}
 if(b.dataset.lpmode){LPF.mode=b.dataset.lpmode;drawLpf();return;}
 if(b.dataset.lplk!=null){LPF.lk=b.dataset.lplk;lpDefTour(LPF);drawLpf();return;}
 if(b.id==='lpno'){LPF=null;drawLpf();lpMsg('');return;}
 if(b.id==='lpok'){var tot=lpTotals(),sum=sumObj(tot);if(LPF.mode==='add'){for(var k in tot)S.bestand[k]=num(S.bestand[k])+tot[k];}else S.bestand=tot;
  var msg=sum.toLocaleString('de-DE')+' Päckchen in die Ladeliste übernommen';
  var lk=LPF.lk,go=false;
  if(lk==='__new'){S.lkw=String(fzCount('lkw')+1);var Ls=lkwList(),nl=Ls[Ls.length-1];if(nl){nl.o.kz=[LPF.zug,LPF.aufl].filter(Boolean).join(' + ');lk=lkwKey(nl);}else lk='';touch('konvoi','fahrzeuge');try{fillFields();drawFz();drawTeams();}catch(x){}if(lk)msg+=', neuen Lkw angelegt';}
  if(lk&&LPF.tour){var lo=lpLkObj(lk);if(lo&&!lo.o.tour){lo.o.tour=LPF.tour;touch('fahrzeuge');try{drawFz();}catch(x){}msg+=', Lkw der Tour '+LPF.tour+' zugeordnet';}}
  if(lk){var pkOf=function(c){var pk={};c.items.forEach(function(i){if(i.k.indexOf('?')<0&&num(i.n))pk[i.k]=(pk[i.k]||0)+num(i.n);});return pk;};
   var P2={},old=S.paletten[lk]||{};if(LPF.mode==='add')Object.keys(old).forEach(function(k){if(sumObj(old[k]&&old[k].pk||{}))P2[k]=old[k];});
   LPF.cells.forEach(function(c){if(!c.p)return;var pk=pkOf(c);if(sumObj(pk))P2[c.p]={pk:pk,nr:c.id||''};});
   var free=[];for(var q=1;q<=PL;q++)if(!P2[q])free.push(q);var over=0;
   LPF.cells.forEach(function(c){if(c.p)return;var pk=pkOf(c);if(!sumObj(pk))return;var q2=free.shift();if(!q2){over++;return;}P2[q2]={pk:pk,nr:c.id||''};});
   S.paletten[lk]=P2;selL=lk;selP=0;go=true;msg+=' und '+plural(Object.keys(P2).length,'Stellplatz','Stellplätze')+' im Ladeplan belegt'+(over?' ('+over+' Paletten passten nicht mehr auf den Auflieger)':'');}
  touch('bestand');drawBest();calcPk();if(typeof drawLadeplan==='function')drawLadeplan();LPF=null;drawLpf();lpMsg('<span class="ok">'+esc(msg)+'.</span>');toast(msg+'.');if(go&&typeof openPanel==='function')openPanel('ladeplan',true);}});
$('lpFile').addEventListener('change',function(e){var f=e.target.files[0];if(f)lpRun(f);e.target.value='';});

function rbQrSvg(text,px){var m=RBQR(text),n=m.length,q=4,s=n+2*q,d='';for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(m[y][x])d+='M'+(x+q)+' '+(y+q)+'h1v1h-1z';return '<svg viewBox="0 0 '+s+' '+s+'" width="'+(px||220)+'" height="'+(px||220)+'" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect width="'+s+'" height="'+s+'" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>';}
/* ---------- Abschlussbericht: Statistik ---------- */
var BRSX={j:'#2f6fd6',m:'#f08cb8',u:'#f39a2b'};
function brStatData(){var d={},ld=loadedByCat()||{},dist={};
 S.abgaben.forEach(function(a){for(var k in a.pk||{})dist[k]=(dist[k]||0)+num(a.pk[k]);});
 d.ld=sumObj(ld);d.ab=sumObj(dist);
 d.age=AG.map(function(g){var o={k:g[0],l:g[1].split(' ')[0],r:g[1].split(' ')[1]||'',j:0,m:0,u:0,ld:0};SX.forEach(function(x){o[x[0]]=num(dist[x[0]+g[0]]);o.ld+=num(ld[x[0]+g[0]]);});o.t=o.j+o.m+o.u;return o;});
 d.sex=SX.map(function(x){var n=0;AG.forEach(function(g){n+=num(dist[x[0]+g[0]]);});return {k:x[0],l:x[1],n:n};});
 var byD={};S.abgaben.forEach(function(a){if(!a.datum)return;byD[a.datum]=(byD[a.datum]||0)+sumObj(a.pk||{});});
 d.days=Object.keys(byD).sort().map(function(k){return {d:k,n:byD[k]};});
 var byO={};S.abgaben.forEach(function(a){var k=String(a.ort||'').trim();if(!k)return;byO[k]=(byO[k]||0)+sumObj(a.pk||{});});
 d.orte=Object.keys(byO).map(function(k){return {o:k,n:byO[k]};}).filter(function(x){return x.n;}).sort(function(a,b){return b.n-a.n;});
 d.lkw=lkwList().map(function(x){var k=lkwKey(x),P=(S.paletten||{})[k]||{},l=0,np=0,a=0;Object.keys(P).forEach(function(p){var s=sumObj(P[p]&&P[p].pk||{});if(s){l+=s;np++;}});
  S.abgaben.forEach(function(g){if(g.lkw===k)a+=sumObj(g.pk||{});});return {n:(x.o.ruf||x.lab)+(x.o.tour?' · '+x.o.tour:''),l:l,a:a,p:np};}).filter(function(x){return x.l||x.a;});
 d.hin={km:0,h:0};d.rk={km:0,h:0};try{var R=sched();d.hin={km:R.total||0,h:R.drive||0};if(rueckOn())withTrip(S.rueck,function(){var R2=sched();d.rk={km:R2.total||0,h:R2.drive||0};});}catch(e){}
 d.stops=(S.vias||[]).length+(rueckOn()?(S.rueck.vias||[]).length:0);
 var UL=typeof uList==='function'?uList():[];d.unterk=UL.length;d.naechte=UL.reduce(function(s,u){return s+nights(u);},0);
 var fz={pkw:0,lkw:0,bus:0};fzRows().forEach(function(x){fz[x.t]=(fz[x.t]||0)+1;});d.fz=fz;d.pers=brCrew().length;
 var P=typeof fzTourPeople==='function'?fzTourPeople():[];d.mf=P.length;
 if(P.length){var fn={};P.forEach(function(p){var f=String(p.f||'Mitfahrer').trim()||'Mitfahrer';fn[f]=(fn[f]||0)+1;});d.fn=Object.keys(fn).map(function(k){return {l:k,n:fn[k]};}).sort(function(a,b){return b.n-a.n;});
  var cl={},fr=0;P.forEach(function(p){if(p.ct==='fr'){fr++;return;}var c=String(p.club||'').trim();if(c)cl[c]=1;});d.clubs=Object.keys(cl).length;d.freunde=fr;d.dol=P.filter(function(p){return p.dol;}).length;}
 d.tank=fzRows().map(function(x){var t=(S.tank||{})[tkKeyOf(x)];if(!t)return null;var D=0,B=0,A=0;(t.rows||[]).forEach(function(r){if(r.was==='D')D+=num(r.menge);else if(r.was==='B')B+=num(r.menge);else if(r.was==='A')A+=num(r.menge);});
  var km=num(t.kmE)>num(t.kmA)&&num(t.kmA)?num(t.kmE)-num(t.kmA):0;if(!D&&!B&&!A&&!km)return null;return {n:x.o.ruf||x.lab,t:x.t,D:D,B:B,A:A,km:km,v:km&&(D+B)?(D+B)/km*100:0};}).filter(Boolean);
 var tg=0;if(S.date){var d1=(S.rueck&&S.rueck.date)||'';d.days.forEach(function(x){if(x.d>d1)d1=x.d;});if(d1&&d1>=S.date)tg=Math.round((new Date(d1)-new Date(S.date))/864e5)+1;}d.tage=tg;
 d.km=d.hin.km+d.rk.km;
 var b=brNorm(),rs=BR_ORGA.map(function(o){return b.orga[o[0]]||0;}).filter(Boolean);d.orga=rs.length?rs.reduce(function(s,v){return s+v;},0)/rs.length:0;d.orgaN=rs.length;
 return d;}
function brN(n){return Math.round(n).toLocaleString('de-DE');}
function brPct(a,b){return b?Math.round(a/b*100):0;}
function brDonut(a,b,sz){var r=42,c=2*Math.PI*r,p=b?Math.min(1,a/b):0;return '<svg viewBox="0 0 110 110" width="'+(sz||120)+'" height="'+(sz||120)+'" aria-hidden="true"><circle cx="55" cy="55" r="'+r+'" fill="none" stroke="var(--soft)" stroke-width="14"/><circle cx="55" cy="55" r="'+r+'" fill="none" stroke="var(--accent)" stroke-width="14" stroke-linecap="round" stroke-dasharray="'+(c*p).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 55 55)"/><text x="55" y="53" text-anchor="middle" font-size="20" font-weight="800" fill="var(--ink)">'+brPct(a,b)+' %</text><text x="55" y="70" text-anchor="middle" font-size="9.5" fill="var(--mute)">verteilt</text></svg>';}
function brStatHtml(){var d=brStatData(),cards=[];
 var kpi=[[d.ab?brN(d.ab):'',d.ld?'von '+brN(d.ld)+' Päckchen verteilt':'Päckchen verteilt'],[d.orte.length||'',d.orte.length===1?'Abgabeort':'Abgabeorte'],[d.km?kmf(d.km):'','gefahren'],[d.tage||'','Tage unterwegs'],[d.pers||d.mf||'','Personen'],[d.ab&&d.pers?brN(d.ab/d.pers):'','Päckchen je Person'],[d.ab&&d.km?(d.ab/d.km*100).toLocaleString('de-DE',{maximumFractionDigits:0}):'','Päckchen je 100 km'],[d.naechte||'',d.naechte===1?'Übernachtung':'Übernachtungen']].filter(function(k){return k[0];});
 if(!d.ab&&!d.ld&&!d.km&&!kpi.length)return '<p class="small mute">Noch keine Daten. Die Statistik füllt sich aus Ladeliste, Abgaben, Strecke, Fahrzeugen und Tankprotokoll.</p>';
 var h='<div class="bskpi">'+kpi.map(function(k){return '<div><b>'+esc(String(k[0]))+'</b><span>'+esc(k[1])+'</span></div>';}).join('')+'</div>';
 if(d.ld||d.ab){cards.push('<div class="bsc"><h4>Päckchen</h4><div class="bsdon">'+brDonut(d.ab,d.ld||d.ab)+'<ul class="bsleg"><li><i style="background:var(--accent)"></i>verteilt <b>'+brN(d.ab)+'</b></li>'+(d.ld?'<li><i style="background:var(--soft)"></i>noch an Bord <b>'+brN(Math.max(0,d.ld-d.ab))+'</b></li><li><i class="o"></i>geladen <b>'+brN(d.ld)+'</b></li>':'')+'</ul></div>'
  +(d.ab?'<div class="bssex">'+d.sex.map(function(x){return '<span><i style="background:'+BRSX[x.k]+'"></i>'+x.l+' <b>'+brPct(x.n,d.ab)+' %</b></span>';}).join('')+'</div>':'')+'</div>');}
 if(d.ab){var mx=Math.max.apply(null,d.age.map(function(a){return a.t;}))||1;
  cards.push('<div class="bsc"><h4>Nach Altersgruppe</h4>'+d.age.map(function(a){return '<div class="bsrow"><div class="bsl"><b>'+a.l+'</b><small>'+esc(a.r)+'</small></div><div class="bsbar" title="'+a.t+' Päckchen">'+SX.map(function(x){var v=a[x[0]];return v?'<i style="width:'+(v/mx*100).toFixed(1)+'%;background:'+BRSX[x[0]]+'" title="'+x[1]+': '+v+'"></i>':'';}).join('')+'</div><b class="bsn">'+brN(a.t)+'</b></div>';}).join('')
   +'<div class="bssex sm">'+SX.map(function(x){return '<span><i style="background:'+BRSX[x[0]]+'"></i>'+x[1]+'</span>';}).join('')+'</div></div>');}
 if(d.days.length){var md=Math.max.apply(null,d.days.map(function(x){return x.n;}))||1;
  cards.push('<div class="bsc"><h4>Verteilt je Tag</h4><div class="bscol">'+d.days.map(function(x){return '<div><b>'+brN(x.n)+'</b><i style="height:'+Math.max(4,x.n/md*100).toFixed(1)+'%"></i><span>'+esc(dsh(x.d))+'</span></div>';}).join('')+'</div></div>');}
 if(d.orte.length){var mo=d.orte[0].n||1,top=d.orte.slice(0,8);
  cards.push('<div class="bsc"><h4>Abgabeorte'+(d.orte.length>8?' (Top 8 von '+d.orte.length+')':'')+'</h4>'+top.map(function(x,i){return '<div class="bsrow"><div class="bsl"><b>'+esc(x.o)+'</b></div><div class="bsbar"><i style="width:'+(x.n/mo*100).toFixed(1)+'%;background:'+(i?'var(--accent)':'#c62828')+'"></i></div><b class="bsn">'+brN(x.n)+'</b></div>';}).join('')+'</div>');}
 if(d.lkw.length){cards.push('<div class="bsc"><h4>Je Lkw</h4>'+d.lkw.map(function(x){var L=x.l||x.a;return '<div class="bslkw"><div class="bslh"><b>'+esc(x.n)+'</b><span>'+brN(x.a)+' verteilt · '+brN(x.l)+' geladen'+(x.p?' auf '+x.p+' Paletten':'')+'</span></div><div class="bsbar two"><i style="width:'+Math.min(100,x.a/Math.max(x.l,x.a)*100).toFixed(1)+'%"></i></div></div>';}).join('')+'</div>');}
 if(d.km||d.unterk||d.stops){var rv=[[d.hin.km?kmf(d.hin.km):'','Hinfahrt'],[d.hin.h?hm(d.hin.h):'','Fahrzeit Hinfahrt'],[d.rk.km?kmf(d.rk.km):'','Rückfahrt'],[d.rk.h?hm(d.rk.h):'','Fahrzeit Rückfahrt'],[d.stops||'',d.stops===1?'geplanter Stopp':'geplante Stopps'],[d.unterk||'',d.unterk===1?'Unterkunft':'Unterkünfte'],[d.naechte||'',d.naechte===1?'Nacht':'Nächte']].filter(function(x){return x[0];});
  cards.push('<div class="bsc"><h4>Strecke und Übernachtung</h4><div class="bsmini">'+rv.map(function(x){return '<div><b>'+esc(String(x[0]))+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div></div>');}
 var fzt=[['pkw','Pkw'],['lkw','Lkw'],['bus','Reisebus']].filter(function(t){return d.fz[t[0]];});
 if(fzt.length||d.mf){var c='<div class="bsc"><h4>Team und Fahrzeuge</h4><div class="bsfz">'+fzt.map(function(t){return '<div>'+FZSVG[t[0]]+'<b>'+d.fz[t[0]]+'</b><span>'+t[1]+'</span></div>';}).join('')+'</div>';
  if(d.fn&&d.fn.length){var mf=d.fn[0].n||1;c+=d.fn.slice(0,6).map(function(x){return '<div class="bsrow"><div class="bsl"><b>'+esc(x.l)+'</b></div><div class="bsbar"><i style="width:'+(x.n/mf*100).toFixed(1)+'%;background:var(--accent)"></i></div><b class="bsn">'+x.n+'</b></div>';}).join('');
   c+='<p class="small mute" style="margin:6px 0 0">'+[d.clubs?d.clubs+(d.clubs===1?' Club':' Clubs'):'',d.freunde?d.freunde+(d.freunde===1?' Freund':' Freunde')+' des WPK':'',d.dol?d.dol+' mit Dolmetscher-Kenntnissen':''].filter(Boolean).join(' · ')+'</p>';}
  cards.push(c+'</div>');}
 if(d.tank.length){cards.push('<div class="bsc"><h4>Tankprotokoll</h4><div class="scroll"><table class="bstk"><thead><tr><th>Fahrzeug</th><th>Diesel</th><th>Benzin</th><th>AdBlue</th><th>km</th><th>l/100 km</th></tr></thead><tbody>'+d.tank.map(function(x){var f=function(v){return v?brN(v):'–';};return '<tr><td>'+esc(x.n)+'</td><td>'+f(x.D)+'</td><td>'+f(x.B)+'</td><td>'+f(x.A)+'</td><td>'+f(x.km)+'</td><td>'+(x.v?x.v.toLocaleString('de-DE',{maximumFractionDigits:1}):'–')+'</td></tr>';}).join('')+'</tbody></table></div><p class="small mute" style="margin:6px 0 0">Mengen in Litern, ohne Kosten.</p></div>');}
 if(d.orgaN){cards.push('<div class="bsc"><h4>Bewertung der Organisation</h4><div class="bsorg"><b>'+d.orga.toLocaleString('de-DE',{maximumFractionDigits:1})+'</b><span>von 5 Sternen im Schnitt<br>'+d.orgaN+' von '+BR_ORGA.length+' Bereichen bewertet</span></div></div>');}
 return h+'<div class="bsgrid">'+cards.join('')+'</div>';}
/*XJS*//* ---------- Zusatzfunktionen: Fahrermodus, Checklisten, Länderinfos, Sprachhilfe, Fotos, Kosten, Jahresvergleich ---------- */
IC.steer='M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4M3.5 11h6.5M14 11h6.5M12 14v7';
IC.check='M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10M3.5 6l1 1 2-2';
IC.globe='M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18';
IC.lang='M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5 7M11 5c-.8 3.5-3 6.5-7 8M13 21l4-10 4 10M14.5 17.5h5';
IC.calc='M6 3h12v18H6zM9 7h6M9 11h.01M12 11h.01M15 11h.01M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01';
I2.cam='M4 8h3l2-3h6l2 3h3v11H4zM12 10.5a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0-6.4';
I2.nav='M3 11l18-8-8 18-2-8z';
I2.sound='M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11';
I2.big='M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5';
SECT.checklisten=['check'];SECT.archiv=['archiv'];
function xOpen(pid){if(pid==='fahrplan')fpDraw();if(pid==='fahrer')fmDraw();if(pid==='check')chkDraw();if(pid==='laender')liDraw();if(pid==='sprache')spDraw();if(pid==='kosten')kuDraw();}
function xClose(pid){if(pid==='fahrer'){clearInterval(FM.tm);FM.tm=null;fmWake(false);}}
function xLink(u,t){return '<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t)+'</a>';}

/* ===== Fahrermodus ===== */
var FM={trip:'hin',idx:null,wl:null,tm:null,want:false};
function fmAll(){var f=function(){var R=sched();return R.rows;};return FM.trip==='rueck'&&rueckOn()?withTrip(S.rueck,f):f();}
function fmClock(d){return tfmt.format(d);}
function fmDay(d){var t=new Date();return d.toDateString()===t.toDateString()?'':dfmt.format(d)+', ';}
function fmIn(ms){var m=Math.max(0,Math.round(ms/60000));if(m<60)return m+' Min';var h=Math.floor(m/60),r=m%60;if(h>=48)return Math.round(h/24)+' Tagen';return h+' Std'+(r?' '+r+' Min':'');}
function fmAuto(stops){var now=Date.now();for(var j=0;j<stops.length;j++){var r=stops[j],end=j===stops.length-1?r.arr.getTime():r.dep.getTime();if(end>now)return j;}return stops.length-1;}
function fmDraw(){var host=$('fmbody');if(!host)return;
 if(FM.trip==='rueck'&&!rueckOn())FM.trip='hin';
 var all=[];try{all=fmAll();}catch(e){}
 var stops=all.filter(function(r){return isStop(r.s);});
 var seg=rueckOn()?'<div class="seg fmseg" role="group" aria-label="Fahrt"><button type="button" data-fmtrip="hin" aria-pressed="'+(FM.trip==='hin')+'">Hinfahrt</button><button type="button" data-fmtrip="rueck" aria-pressed="'+(FM.trip==='rueck')+'">Rückfahrt</button></div>':'';
 if(stops.length<2||!stops.some(function(r){return r.s.o.name;})){host.innerHTML=seg+emptyBox('road','Noch keine Strecke','Leg Start, Stopps und Ziel fest. Dann zeigt der Fahrermodus hier den nächsten Halt.','Strecke planen','strecke');return;}
 var auto=fmAuto(stops),j=FM.idx==null?auto:Math.max(0,Math.min(stops.length-1,FM.idx)),r=stops[j],s=r.s,now=Date.now();
 var prevI=j>0?stops[j-1].i:-1,hints=all.filter(function(x){return x.i>prevI&&x.i<r.i&&!isStop(x.s);});
 var kind=s.k==='start'?'Start':s.k==='ziel'?'Ziel':(VT[vt(s)]||'Halt');
 var status='';
 if(j===auto){
  if(j===0&&now<r.dep.getTime())status='Abfahrt in '+fmIn(r.dep-now);
  else if(j===stops.length-1&&now>=r.arr.getTime())status='Ziel erreicht';
  else if(now>=r.arr.getTime()&&now<r.dep.getTime())status='Jetzt hier · weiter in '+fmIn(r.dep-now);
  else status='Nächster Halt · in '+fmIn(r.arr-now);}
 else status=j<auto?'Bereits passiert':'Später auf der Strecke';
 var tline=j===0?'<b>ab '+fmDay(r.dep)+fmClock(r.dep)+'</b>':'<b>an '+fmDay(r.arr)+fmClock(r.arr)+'</b>'+(r.dwell?(vt(r.s)==='aufenthalt'?' · '+dwTxt(r):' · ab '+fmClock(r.dep)+' ('+Math.round(r.dwell)+' Min)'):'');
 var dist=j>0?kmf(r.legKm)+' · ca. '+hm(r.legMin)+' ab '+esc(stops[j-1].s.o.name||'vorigem Halt'):'Gesamtstrecke '+kmf(stops[stops.length-1].km);
 var has=s.o.lat!=null&&s.o.lon!=null,ll=has?s.o.lat+','+s.o.lon:'';
 var nav=has?'<div class="fmnavb"><a class="fmbtn pri" href="https://www.google.com/maps/dir/?api=1&destination='+ll+'&travelmode=driving" target="_blank" rel="noopener">'+i2('nav')+'Google Maps</a><a class="fmbtn" href="https://maps.apple.com/?daddr='+ll+'&dirflg=d" target="_blank" rel="noopener">'+i2('nav')+'Apple Karten</a><a class="fmbtn waze" href="https://waze.com/ul?ll='+ll+'&navigate=yes" target="_blank" rel="noopener">'+i2('nav')+'Waze</a><a class="fmbtn" href="https://www.openstreetmap.org/?mlat='+s.o.lat+'&mlon='+s.o.lon+'#map=15/'+s.o.lat+'/'+s.o.lon+'" target="_blank" rel="noopener">'+i2('map')+'Karte</a></div>':'<p class="small warn">Für diesen Halt ist noch kein Ort auf der Karte gewählt.</p>';
 var note=String(s.o.note||s.o.info||s.o.hint||'').trim();
 var h=seg+'<div class="fmstat'+(status==='Ziel erreicht'?' done':'')+'">'+esc(status)+'</div>'
  +'<div class="fmcard"><div class="fmk">Halt '+(j+1)+' von '+stops.length+' · '+esc(kind)+'</div><div class="fmn">'+esc(s.o.name||'Ort offen')+'</div>'
  +'<div class="fmt">'+tline+'</div><div class="fmd">'+dist+'</div>'+(j<stops.length-1?fpBadge(r.s.key):'')+(note?'<p class="fmnote">'+esc(note)+'</p>':'')
  +(hints.length?'<ul class="fmh">'+hints.map(function(x){return '<li>'+i2('pin')+'<span><b>'+esc(x.s.o.name||'Hinweis')+'</b>'+(x.s.o.note?' · '+esc(x.s.o.note):'')+'<span class="mute"> · ca. '+fmClock(x.arr)+'</span></span></li>';}).join('')+'</ul>':'')
  +nav+'</div>'
  +'<div class="fmpn"><button type="button" data-fm="prev"'+(j?'':' disabled')+'>‹ Vorheriger</button><button type="button" data-fm="now"'+(FM.idx==null?' disabled':'')+'>Jetzt</button><button type="button" data-fm="next"'+(j<stops.length-1?'':' disabled')+'>Nächster ›</button></div>';
 var K=(S.kontakte||[]).filter(function(k){return String(k.tel||'').replace(/\D/g,'').length>=3;});
 var ord={leitung:0,med:2,notruf:3};K.sort(function(a,b){var x=ord[kKind(a)],y=ord[kKind(b)];return (x==null?1:x)-(y==null?1:y);});
 h+='<h3 class="fmh3">Anrufen</h3><div class="fmcall"><a class="fmbtn crit" href="tel:112">'+i2('phone')+'112 Notruf</a>'+K.slice(0,8).map(function(k){return '<a class="fmbtn" href="'+esc(telHref(k.tel))+'">'+(kPhoto(k.name)?'<span class="fmav"><img src="'+esc(kPhoto(k.name))+'" alt="" loading="lazy" data-imgfail="parent"></span>':i2('phone'))+'<span><b>'+esc(k.name||k.rolle||'Kontakt')+'</b>'+(k.rolle&&k.name?'<small>'+esc(k.rolle)+'</small>':'')+'</span></a>';}).join('')+'</div>';
 h+='<div class="fmfoot"><label class="fmwl"><input type="checkbox" id="fmwl"'+(FM.want?' checked':'')+'> Bildschirm nicht ausschalten</label><button type="button" class="mini" data-fmgo="ladeplan">'+i2('gift')+'Päckchen abgeben</button></div>';
 host.innerHTML=h;
 if(!FM.tm)FM.tm=setInterval(function(){if(APP.pid==='fahrer'&&document.visibilityState==='visible')fmDraw();},30000);}
async function fmWake(on){FM.want=on;try{if(on){if(navigator.wakeLock&&(!FM.wl||FM.wl.released))FM.wl=await navigator.wakeLock.request('screen');}else if(FM.wl){await FM.wl.release();FM.wl=null;}}catch(e){if(on)toast('Bildschirm-Sperre lässt sich in diesem Browser nicht verhindern.');}}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&FM.want&&APP.pid==='fahrer')fmWake(true);});
$('fmbody').addEventListener('click',function(e){var t=e.target.closest('[data-fm],[data-fmtrip],[data-fmgo]');if(!t)return;
 if(t.dataset.fmgo){openPanel(t.dataset.fmgo,true);return;}
 if(t.dataset.fmtrip){FM.trip=t.dataset.fmtrip;FM.idx=null;fmDraw();return;}
 var all=fmAll().filter(function(r){return isStop(r.s);}),cur=FM.idx==null?fmAuto(all):FM.idx;
 if(t.dataset.fm==='now')FM.idx=null;else FM.idx=Math.max(0,Math.min(all.length-1,cur+(t.dataset.fm==='next'?1:-1)));
 if(FM.idx===fmAuto(all))FM.idx=null;fmDraw();SCR.scrollTo(0,0);});
$('fmbody').addEventListener('change',function(e){if(e.target.id==='fmwl')fmWake(e.target.checked);});

/* ===== Checklisten ===== */
var CHK0=[
 {id:'pack',n:'Ausstattung im Fahrzeug',items:[['p1','Warnwesten für alle Personen'],['p2','Warndreieck und Verbandskasten'],['p3','Feuerlöscher'],['p4','Spanngurte und Antirutschmatten'],['p5','Arbeitshandschuhe'],['p6','Taschenlampe mit Ersatzbatterien'],['p7','Ladekabel und Powerbank'],['p8','Bargeld in Euro und Landeswährung'],['p9','Wasser und Verpflegung für unterwegs'],['p10','Persönliche Medikamente'],['p11','Warme Kleidung, Mütze, Handschuhe'],['p12','Eiskratzer und Handfeger']]},
 {id:'grenze',n:'Grenzunterlagen',items:[['g1','Reisepass oder Personalausweis (gültig)'],['g2','Führerschein'],['g3','Fahrzeugschein (Zulassungsbescheinigung Teil I)'],['g4','Vollmacht des Halters, wenn das Fahrzeug nicht dir gehört'],['g5','Grüne Versicherungskarte'],['g6','Ladeliste und Packliste'],['g7','Zoll- und Spendenpapiere für Hilfsgüter'],['g8','CMR-Frachtbrief (Lkw)'],['g9','Fahrerkarte für den Tachografen (Lkw)'],['g10','Vignetten gekauft, Mautbox eingeschaltet'],['g11','Roadbook und Notfallnummern griffbereit']]},
 {id:'fz',n:'Fahrzeugcheck',items:[['f1','Motoröl'],['f2','Kühlwasser'],['f3','Scheibenwaschwasser (frostsicher)'],['f4','Reifendruck und Profil, Winterreifen'],['f5','Licht, Blinker, Bremslicht'],['f6','Bremsen'],['f7','AdBlue aufgefüllt'],['f8','Tank voll'],['f9','Ladung gesichert'],['f10','Spiegel eingestellt'],['f11','Reserverad oder Pannenset'],['f12','Abfahrtskontrolle (Lkw)']]}];
var chkVeh='',chkEdit=false;try{chkVeh=localStorage.getItem('roadbook-chk-veh')||'';}catch(e){}
function chkS(){if(!S.check||typeof S.check!=='object')S.check={lists:null,done:{}};if(!S.check.done)S.check.done={};return S.check;}
function chkLists(){var c=chkS();return c.lists||CHK0.map(function(l){return {id:l.id,n:l.n,items:l.items.map(function(x){return {id:x[0],t:x[1]};})};});}
function chkOwn(){var c=chkS();if(!c.lists)c.lists=chkLists();return c.lists;}
function chkVehs(){var L=fzRows().map(function(x){return {k:vehKey(x),n:(x.o.ruf||x.lab)+(x.o.kz?' · '+x.o.kz:'')};});L.push({k:'_',n:'Ohne Fahrzeug'});return L;}
function chkProg(k){var d=chkS().done[k]||{},n=0,t=0;chkLists().forEach(function(l){l.items.forEach(function(i){t++;if(d[i.id])n++;});});return {n:n,t:t};}
function chkDraw(){var host=$('chkbody');if(!host)return;var V=chkVehs();if(!V.some(function(v){return v.k===chkVeh;}))chkVeh=V[0].k;
 var d=chkS().done[chkVeh]||{},Ls=chkLists();
 var h='<div class="chkveh" role="group" aria-label="Fahrzeug">'+V.map(function(v){var p=chkProg(v.k);return '<button type="button" data-cveh="'+esc(v.k)+'" aria-pressed="'+(v.k===chkVeh)+'"><b>'+esc(v.n)+'</b><span>'+p.n+' / '+p.t+'</span></button>';}).join('')+'</div>';
 h+=Ls.map(function(l){var n=l.items.filter(function(i){return d[i.id];}).length,all=l.items.length&&n===l.items.length;
  return '<section class="chkl'+(all?' done':'')+'" data-cl="'+esc(l.id)+'"><div class="chkh"><b>'+esc(l.n)+'</b><span class="chkc">'+n+' / '+l.items.length+'</span>'+(chkEdit?'<button type="button" class="mini danger" data-cdell>Liste löschen</button>':'')+'</div><div class="chkbar"><i style="width:'+(l.items.length?n/l.items.length*100:0).toFixed(1)+'%"></i></div>'
   +l.items.map(function(i){var on=!!d[i.id];return '<div class="chki'+(on?' on':'')+'"><label><input type="checkbox" data-ci="'+esc(i.id)+'"'+(on?' checked':'')+'><span>'+esc(i.t)+'</span></label>'+(on&&typeof d[i.id]==='string'?'<small>'+esc(d[i.id])+'</small>':'')+(chkEdit?'<button type="button" class="chkx" data-cdel="'+esc(i.id)+'" aria-label="Punkt löschen">✕</button>':'')+'</div>';}).join('')
   +(chkEdit?'<form class="chkadd" data-cadd><input placeholder="Neuer Punkt" maxlength="120" aria-label="Neuer Punkt"><button type="submit" class="mini">Hinzufügen</button></form>':'')+'</section>';}).join('');
 h+='<div class="chkfoot">'+(chkEdit?'<form class="chkadd" data-cnew><input placeholder="Name einer neuen Liste" maxlength="60" aria-label="Neue Liste"><button type="submit" class="mini">Liste anlegen</button></form><button type="button" class="mini" data-cdef>Vorlage wiederherstellen</button>':'')
  +'<button type="button" class="mini" data-cedit>'+(chkEdit?'Fertig':'Listen bearbeiten')+'</button><button type="button" class="mini" data-creset>Haken bei diesem Fahrzeug entfernen</button></div>';
 host.innerHTML=h;}
function chkSave(){touch('checklisten');}
$('chkbody').addEventListener('change',function(e){var t=e.target;if(!t.dataset.ci)return;var c=chkS(),d=c.done[chkVeh]||(c.done[chkVeh]={});
 if(t.checked)d[t.dataset.ci]=meTag()||1;else delete d[t.dataset.ci];chkSave();chkDraw();});
$('chkbody').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
 if(t.dataset.cveh){chkVeh=t.dataset.cveh;try{localStorage.setItem('roadbook-chk-veh',chkVeh);}catch(x){}chkDraw();return;}
 if(t.hasAttribute('data-cedit')){chkEdit=!chkEdit;chkDraw();return;}
 if(t.hasAttribute('data-creset')){chkS().done[chkVeh]={};chkSave();chkDraw();return;}
 if(t.hasAttribute('data-cdef')){chkS().lists=null;chkSave();chkDraw();return;}
 if(t.dataset.cdel){var L=chkOwn();L.forEach(function(l){l.items=l.items.filter(function(i){return i.id!==t.dataset.cdel;});});chkSave();chkDraw();return;}
 if(t.hasAttribute('data-cdell')){var id=t.closest('[data-cl]').dataset.cl;chkS().lists=chkOwn().filter(function(l){return l.id!==id;});chkSave();chkDraw();}});
$('chkbody').addEventListener('submit',function(e){e.preventDefault();var f=e.target,v=f.querySelector('input').value.trim();if(!v)return;
 if(f.hasAttribute('data-cnew'))chkOwn().push({id:'l'+rid(),n:v,items:[]});
 else{var id=f.closest('[data-cl]').dataset.cl,l=chkOwn().find(function(x){return x.id===id;});if(l)l.items.push({id:'i'+rid(),t:v});}
 chkSave();chkDraw();});

/* ===== Länderinfos ===== */
var LI={
 DE:{n:'Deutschland',nr:[['112','Rettung, Feuerwehr'],['110','Polizei']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,5 (Fahranfänger und unter 21: 0,0)", "Winterreifen bei Schnee, Eis und Glätte Pflicht"],pkw:'Keine Vignette für Pkw.',lkw:'Fahrzeuge über 3,5 t: streckenbezogene Lkw-Maut auf Autobahnen und Bundesstraßen (Toll Collect, App oder Fahrzeuggerät).',l:[['Toll Collect','https://www.toll-collect.de']]},
 AT:{n:'Österreich',nr:[['112','Euronotruf'],['133','Polizei'],['144','Rettung'],['122','Feuerwehr']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,5, für Lkw über 7,5 t 0,1", "1. Nov. bis 15. Apr.: Winterreifen bei winterlichen Verhältnissen", "Lkw über 3,5 t und Busse: in dieser Zeit Winterreifen Pflicht und Schneeketten mitführen", "Rettungsgasse bei Stau bilden"],pkw:'Bis 3,5 t: Vignette, auch digital.',lkw:'Über 3,5 t: GO-Maut mit GO-Box, vor der Einreise einschalten.',l:[['ASFINAG Vignette','https://www.asfinag.at'],['GO-Maut','https://www.go-maut.at']]},
 CZ:{n:'Tschechien',nr:[['112','Euronotruf'],['158','Polizei'],['155','Rettung'],['150','Feuerwehr']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,0", "Abblendlicht oder Tagfahrlicht ganzjährig", "Winterreifen 1. Nov. bis 31. März bei winterlichen Verhältnissen"],pkw:'Bis 3,5 t: elektronische Vignette (e-dálnice).',lkw:'Über 3,5 t: elektronische Maut nach Strecke.',l:[['e-dálnice','https://edalnice.cz'],['Lkw-Maut','https://www.mytocz.eu']]},
 SK:{n:'Slowakei',nr:[['112','Euronotruf'],['158','Polizei'],['155','Rettung'],['150','Feuerwehr']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,0", "Abblendlicht oder Tagfahrlicht ganzjährig", "Winterreifen bei Schnee und Eis; Fahrzeuge über 3,5 t: 15. Nov. bis 31. März immer"],pkw:'Bis 3,5 t: elektronische Vignette (eznamka).',lkw:'Über 3,5 t: elektronische Maut (emyto).',l:[['eznamka','https://eznamka.sk'],['emyto','https://www.emyto.sk']]},
 HU:{n:'Ungarn',nr:[['112','Euronotruf']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,0, schon geringe Mengen werden hart bestraft", "Abblendlicht außerorts ganzjährig", "Keine Winterreifenpflicht"],pkw:'Bis 3,5 t: e-Matrica (elektronische Vignette).',lkw:'Über 3,5 t: streckenbezogene Maut HU-GO.',l:[['e-Matrica','https://nemzetiutdij.hu'],['HU-GO','https://www.hu-go.hu']],g:[['Wartezeiten der Polizei (Határinfó)','https://www.police.hu/hu/hirek-es-informaciok/hatarinfo']]},
 SI:{n:'Slowenien',nr:[['112','Rettung, Feuerwehr'],['113','Polizei']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,5 (Berufskraftfahrer 0,0)", "Licht ganzjährig", "15. Nov. bis 15. März Winterausrüstung Pflicht"],pkw:'Bis 3,5 t: e-Vinjeta.',lkw:'Über 3,5 t: elektronische Maut DarsGo.',l:[['e-Vinjeta','https://evinjeta.dars.si'],['DarsGo','https://www.darsgo.si']],g:[['Verkehrslage promet.si','https://www.promet.si']]},
 HR:{n:'Kroatien',nr:[['112','Euronotruf'],['192','Polizei'],['194','Rettung']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,5 (Berufskraftfahrer und unter 24: 0,0)", "Abblendlicht im Winterhalbjahr", "15. Nov. bis 15. Apr. Winterausrüstung Pflicht"],pkw:'Streckenmaut an Mautstellen: bar, mit Karte oder ENC-Gerät.',lkw:'Wie Pkw, nach Fahrzeugklasse. Ein elektronisches System ohne Schranken ist für den 1. März 2027 angekündigt.',l:[['HAC Autobahnmaut','https://www.hac.hr/en/toll']],g:[['Verkehrslage HAK','https://www.hak.hr']]},
 BA:{n:'Bosnien und Herzegowina',nr:[['122','Polizei'],['124','Rettung'],['123','Feuerwehr'],['112','Euronotruf (nicht überall)']],ein:"Personalausweis oder Reisepass, visumfrei bis 90 Tage. Außengrenze: Pass- und Zollkontrolle, Hilfsgüter anmelden.",fs:"Deutscher Kartenführerschein wird anerkannt, internationaler Führerschein als Ergänzung empfohlen.",hw:["Promille 0,3", "Licht ganzjährig", "15. Nov. bis 15. Apr. Winterausrüstung Pflicht", "Grüne Versicherungskarte mitführen"],warn:"Abseits befestigter Straßen und Wege kann es noch Minen geben. Seitenstreifen, Felder und Ruinen nicht betreten.",pkw:'Streckenmaut an Mautstellen auf den Autobahnen.',lkw:'Wie Pkw, nach Fahrzeugklasse.',l:[['Autoceste FBiH','https://www.autoceste.ba']]},
 RS:{n:'Serbien',nr:[['192','Polizei'],['194','Rettung'],['193','Feuerwehr']],ein:"Personalausweis oder Reisepass, visumfrei bis 90 Tage. Außengrenze: Pass- und Zollkontrolle, Hilfsgüter anmelden.",fs:"Deutscher Kartenführerschein wird anerkannt, internationaler Führerschein als Ergänzung empfohlen.",hw:["Promille 0,3 (Berufskraftfahrer 0,0)", "Licht ganzjährig", "1. Nov. bis 1. Apr. Winterausrüstung bei winterlichen Verhältnissen, Profil mindestens 4 mm", "Grüne Versicherungskarte mitführen"],warn:"Nicht über Kosovo nach Serbien einreisen, wenn du nicht vorher aus Serbien in den Kosovo gefahren bist. Die Einreise kann sonst abgelehnt werden.",pkw:'Streckenmaut an Mautstellen, bar, mit Karte oder ENC-Gerät.',lkw:'Wie Pkw, nach Fahrzeugklasse.',l:[['Putevi Srbije Maut','https://www.putevi-srbije.rs/index.php/en/road-toll']],g:[['MUP: Lage an den Grenzübergängen','https://www.mup.gov.rs']]},
 ME:{n:'Montenegro',nr:[['112','Euronotruf'],['122','Polizei'],['124','Rettung'],['123','Feuerwehr']],ein:"Personalausweis oder Reisepass, visumfrei bis 90 Tage. Außengrenze: Pass- und Zollkontrolle.",fs:"Deutscher Kartenführerschein wird anerkannt, internationaler Führerschein als Ergänzung empfohlen.",hw:["Promille 0,3", "Licht ganzjährig", "Winterausrüstung im Winter je nach Strecke vorgeschrieben", "Grüne Versicherungskarte mitführen"],pkw:'Gebühr für den Sozina-Tunnel und die Autobahn Smokovac–Mateševo.',lkw:'Wie Pkw, nach Fahrzeugklasse.',l:[['Monteput','https://www.monteput.me']]},
 MK:{n:'Nordmazedonien',nr:[['112','Euronotruf'],['192','Polizei'],['194','Rettung'],['193','Feuerwehr']],ein:"Personalausweis oder Reisepass, visumfrei bis 90 Tage. Außengrenze: Pass- und Zollkontrolle.",fs:"Deutscher Kartenführerschein wird anerkannt, internationaler Führerschein als Ergänzung empfohlen.",hw:["Promille 0,5 (Fahranfänger und Berufskraftfahrer niedriger)", "Licht ganzjährig", "Winterausrüstung im Winter vorgeschrieben", "Grüne Versicherungskarte mitführen"],pkw:'Streckenmaut an Mautstellen auf den Autobahnen.',lkw:'Wie Pkw, nach Fahrzeugklasse.',l:[]},
 AL:{n:'Albanien',nr:[['112','Notruf'],['129','Polizei'],['127','Rettung'],['128','Feuerwehr']],ein:"Personalausweis oder Reisepass, bei Einreise noch mindestens 3 Monate gültig. Visumfrei bis 90 Tage.",fs:"Deutscher Kartenführerschein wird anerkannt, internationaler Führerschein als Ergänzung empfohlen.",hw:["Promille 0,1", "Abblendlicht oder Tagfahrlicht ganzjährig", "Grüne Versicherungskarte ist Pflicht und wird kontrolliert", "Bei Unfällen kann das Fahrzeug beschlagnahmt werden"],warn:"Viele schwere Unfälle, unbeleuchtete Fahrzeuge und Fuhrwerke, tiefe Schlaglöcher. Überlandfahrten so planen, dass ihr vor Dunkelheit ankommt. Navi und Beschilderung sind nicht immer zuverlässig.",pkw:'Keine Vignette. Gebühr an der Mautstelle beim Kalimash-Tunnel (A1 Rruga e Kombit).',lkw:'Wie Pkw, nach Fahrzeugklasse.',l:[]},
 GR:{n:'Griechenland',nr:[['112','Euronotruf'],['100','Polizei'],['166','Rettung'],['199','Feuerwehr']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,5 (Berufskraftfahrer und Fahranfänger 0,2)", "Schneeketten können im Winter per Schild vorgeschrieben werden"],pkw:'Streckenmaut an Mautstellen auf den Autobahnen.',lkw:'Wie Pkw, nach Fahrzeugklasse.',l:[]},
 RO:{n:'Rumänien',nr:[['112','Notruf']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich. Seit 2025 voll im Schengen-Raum.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,0", "Abblendlicht außerorts ganzjährig", "Winterreifen Pflicht, wenn Schnee oder Eis auf der Straße liegt"],pkw:'Bis 3,5 t: elektronische Rovinietă. Brückenmaut z. B. Fetești–Cernavodă (A2) und Giurgiu–Ruse.',lkw:'Über 3,5 t: seit 1. Oktober 2026 kilometerabhängig über TollRo (App, Portal oder Streckenticket).',l:[['CNAIR: TollRo und Rovinietă','https://www.cnadnr.ro/ro/produseservicii/tollro'],['TollRo-Portal','https://portal.etoll.ro']],g:[['Grenzpolizei: Trafic Online','https://www.politiadefrontiera.ro/ro/traficonline/']]},
 BG:{n:'Bulgarien',nr:[['112','Notruf']],ein:"Personalausweis oder Reisepass. Schengen: in der Regel keine Grenzkontrolle, vorübergehende Kontrollen sind aber möglich. Seit 2025 voll im Schengen-Raum.",fs:"Deutscher Führerschein gilt (EU), internationaler Führerschein nicht nötig.",hw:["Promille 0,5", "Abblendlicht 1. Nov. bis 31. März ganztags", "Keine generelle Winterreifenpflicht"],pkw:'Bis 3,5 t: e-Vignette. Die Donaubrücken Ruse–Giurgiu und Vidin–Calafat kosten extra.',lkw:'Über 3,5 t: streckenabhängige Maut.',l:[['BG Toll (Vignette und Maut)','https://www.bgtoll.bg/en/']],g:[['Grenzpolizei: täglicher Verkehr an den Grenzübergängen','https://www.mvr.bg/%D0%B3%D1%80%D0%B0%D0%BD%D0%B8%D1%87%D0%BD%D0%B0-%D0%BF%D0%BE%D0%BB%D0%B8%D1%86%D0%B8%D1%8F/%D1%82%D1%80%D0%B0%D1%84%D0%B8%D0%BA-%D0%BF%D0%BE-%D0%B3%D0%BA%D0%BF%D0%BF']]},
 MD:{n:'Moldau',nr:[['112','Notruf']],ein:"Personalausweis oder Reisepass, noch mindestens 3 Monate über die Ausreise hinaus gültig. Kein vorläufiger Personalausweis. Außengrenze: Pass- und Zollkontrolle, Hilfsgüter anmelden.",fs:"Deutscher Kartenführerschein wird anerkannt, internationaler Führerschein als Ergänzung empfohlen.",hw:["Promille 0,0", "Abblendlicht 1. Nov. bis 31. März ganztags", "Winterreifen ab 1. Dezember Pflicht", "Grüne Versicherungskarte mitführen"],warn:"Das Auswärtige Amt rät von Reisen nach Transnistrien ab. Die Region ist nicht unter Kontrolle der moldauischen Regierung, es gibt viele Kontrollpunkte. Route so planen, dass sie Transnistrien nicht berührt.",pkw:'Vinietă für alle nicht in Moldau zugelassenen Fahrzeuge, auch im Transit.',lkw:'Ebenfalls Vinietă, Preis nach Fahrzeugklasse.',l:[['e-Vinieta (staatlich)','https://evinieta.gov.md']],g:[['Grenzpolizei: Online-Trafic','https://www.border.gov.md']]}};
var LIREG={'Albanien':['DE','AT','SI','HR','BA','ME','AL'],'Bulgarien':['DE','AT','HU','RO','BG'],'Moldawien':['DE','AT','HU','RO','MD'],'Rumänien Ost':['DE','AT','HU','RO'],'Rumänien West':['DE','AT','HU','RO']};
function liDraw(){var host=$('libody');if(!host)return;var r=regionOf(),first=LIREG[r]||[],rest=Object.keys(LI).filter(function(c){return first.indexOf(c)<0;});
 var card=function(c,open){var x=LI[c];return '<details class="licard"'+(open?' open':'')+'><summary><span class="licc">'+c+'</span><b>'+esc(x.n)+'</b>'+(x.warn?'<span class="liwb" title="Wichtiger Hinweis">!</span>':'')+'<a class="linr" href="tel:'+x.nr[0][0]+'">'+esc(x.nr[0][0])+'</a></summary><div class="libody">'
  +'<h4>Notruf</h4><div class="litel">'+x.nr.map(function(n){return '<a href="tel:'+n[0]+'"><b>'+esc(n[0])+'</b><span>'+esc(n[1])+'</span></a>';}).join('')+'</div>'
  +(x.warn?'<p class="liwarn"><b>Achtung:</b> '+esc(x.warn)+'</p>':'')
  +'<h4>Einreise</h4><p>'+esc(x.ein)+'</p><h4>Führerschein</h4><p>'+esc(x.fs)+'</p>'
  +'<h4>Verkehrsregeln</h4><ul class="lihw">'+x.hw.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>'
  +'<h4>Maut und Vignette</h4><p><b>Pkw:</b> '+esc(x.pkw)+'</p><p><b>Lkw und Bus:</b> '+esc(x.lkw)+'</p>'+(x.l.length?'<p class="lilinks">'+x.l.map(function(l){return xLink(l[1],l[0]);}).join('')+'</p>':'')
  +(x.g?'<h4>Wartezeiten an der Grenze</h4><p class="lilinks">'+x.g.map(function(l){return xLink(l[1],l[0]);}).join('')+'</p>':'')+'</div></details>';};
 var gen='<details class="licard ligen"><summary><span class="licc">ALLE</span><b>Für alle Länder</b></summary><div class="libody"><ul class="lihw">'
  +'<li>Mitfahrende ohne EU-Pass: Visum prüfen. An Schengen-Außengrenzen werden sie im Ein- und Ausreisesystem (EES) mit Foto und Fingerabdruck erfasst, das dauert länger.</li>'
  +'<li>Minderjährige ohne beide Eltern: schriftliche Einverständniserklärung der Sorgeberechtigten mitnehmen.</li>'
  +'<li>Fahrzeugschein im Original und eine Vollmacht des Halters, wenn das Fahrzeug nicht dir gehört.</li>'
  +'<li>Grüne Versicherungskarte: außerhalb der EU Pflicht, auch innerhalb der EU sinnvoll.</li>'
  +'<li>Lkw über 3,5 t: Lenk- und Ruhezeiten und Fahrerkarte beachten, außerhalb der EU gilt das AETR-Abkommen.</li>'
  +'<li>Warnweste für alle Personen, Warndreieck und Verbandskasten an Bord.</li></ul>'
  +'<p class="lilinks">'+xLink('https://www.auswaertiges-amt.de/de/reiseundsicherheit/reise-und-sicherheitshinweise','Auswärtiges Amt: Reise- und Sicherheitshinweise')+xLink('https://www.adac.de/reise-freizeit/reiseplanung/reiseziele/','ADAC Länderinfos')+'</p></div></details>';
 host.innerHTML=gen+(first.length?'<h3 class="lih">Auf der Route nach '+esc(r)+'</h3>'+first.map(function(c){return card(c,false);}).join(''):'<p class="small mute">Wähle beim Konvoi ein Zielland, dann stehen die Länder der Route oben.</p>')
  +(rest.length?'<details class="lirest"'+(first.length?'':' open')+'><summary class="lih">Weitere Länder ('+rest.length+')</summary>'+rest.map(function(c){return card(c,false);}).join('')+'</details>':'')
  +'<p class="small mute">Wartezeiten nach Meldungen anderer Reisender: '+xLink('https://borderalarm.com','borderalarm.com')+'. Stand Dezember 2026, ohne Gewähr. Gilt für deutsche Staatsangehörige. Regeln, Preise und Sicherheitslage ändern sich, bitte vor der Fahrt beim Auswärtigen Amt und ADAC prüfen.</p>';}

/* ===== Sprachhilfe ===== */
var SPL={ro:{n:'Rumänisch',v:'ro-RO'},bg:{n:'Bulgarisch',v:'bg-BG'},sq:{n:'Albanisch',v:'sq-AL'},ru:{n:'Russisch',v:'ru-RU'}};
var SPREG={'Albanien':['sq'],'Bulgarien':['bg'],'Moldawien':['ro','ru'],'Rumänien Ost':['ro'],'Rumänien West':['ro']};
var SPP=[
 ['Begrüßung','Guten Tag','Bună ziua','Добър ден|Dobar den','Mirëdita','Здравствуйте|Sdrawstwuitje'],
 ['Begrüßung','Danke','Mulțumesc','Благодаря|Blagodarja','Faleminderit','Спасибо|Spassiba'],
 ['Begrüßung','Bitte, gern geschehen','Cu plăcere','Моля|Molja','S’ka përse','Пожалуйста|Paschalusta'],
 ['Begrüßung','Ja / Nein','Da / Nu','Да / Не|Da / Ne','Po / Jo','Да / Нет|Da / Njet'],
 ['Begrüßung','Entschuldigung','Scuzați-mă','Извинете|Iswinete','Më falni','Извините|Iswinitje'],
 ['Begrüßung','Sprechen Sie Englisch oder Deutsch?','Vorbiți engleză sau germană?','Говорите ли английски или немски?|Goworite li anglijski ili nemski?','Flisni anglisht apo gjermanisht?','Вы говорите по-английски или по-немецки?|Wy gawarite pa-anglijski ili pa-nemezki?'],
 ['Begrüßung','Auf Wiedersehen','La revedere','Довиждане|Dowischdane','Mirupafshim','До свидания|Da swidanja'],
 ['Begrüßung','Frohe Weihnachten!','Crăciun fericit!','Весела Коледа!|Wesela Koleda!','Gëzuar Krishtlindjet!','С Рождеством!|S Roschdestwom!'],
 ['Verteilung','Wir kommen aus Deutschland.','Venim din Germania.','Идваме от Германия.|Idwame ot Germanija.','Vijmë nga Gjermania.','Мы приехали из Германии.|My prijechali is Germanii.'],
 ['Verteilung','Wir bringen Weihnachtspäckchen für die Kinder.','Aducem cadouri de Crăciun pentru copii.','Носим коледни подаръци за децата.|Nossim koledni podarazi sa dezata.','Sjellim dhurata Krishtlindjesh për fëmijët.','Мы привезли рождественские подарки для детей.|My priwesli roschdestwenskije podarki dlja detej.'],
 ['Verteilung','Wie viele Kinder sind hier?','Câți copii sunt aici?','Колко деца има тук?|Kolko deza ima tuk?','Sa fëmijë janë këtu?','Сколько здесь детей?|Skolko sdes detej?'],
 ['Verteilung','Jungen / Mädchen','Băieți / Fete','Момчета / Момичета|Momtscheta / Momitscheta','Djem / Vajza','Мальчики / Девочки|Maltschiki / Dewotschki'],
 ['Verteilung','Wie alt ist das Kind?','Câți ani are copilul?','На колко години е детето?|Na kolko godini e deteto?','Sa vjeç është fëmija?','Сколько лет ребёнку?|Skolko let rebjonku?'],
 ['Verteilung','Wo können wir parken und entladen?','Unde putem parca și descărca?','Къде можем да паркираме и разтоварим?|Kade moschem da parkirame i rastowarim?','Ku mund të parkojmë dhe të shkarkojmë?','Где мы можем припарковаться и разгрузиться?|Gde my moschem priparkowatsja i rasgrusitsja?'],
 ['Verteilung','Bitte hier unterschreiben.','Vă rog să semnați aici.','Моля, подпишете тук.|Molja, podpischete tuk.','Ju lutem nënshkruani këtu.','Пожалуйста, распишитесь здесь.|Paschalusta, raspischites sdes.'],
 ['Verteilung','Dürfen wir Fotos machen?','Putem face fotografii?','Може ли да снимаме?|Mosche li da snimame?','A mund të bëjmë foto?','Можно сфотографировать?|Moschno sfotografirowat?'],
 ['Unterwegs','Das sind humanitäre Hilfsgüter.','Acestea sunt ajutoare umanitare.','Това е хуманитарна помощ.|Towa e chumanitarna pomoscht.','Këto janë ndihma humanitare.','Это гуманитарная помощь.|Eto gumanitarnaja pomoschtsch.'],
 ['Unterwegs','Die Papiere sind hier.','Documentele sunt aici.','Документите са тук.|Dokumentite sa tuk.','Dokumentet janë këtu.','Документы здесь.|Dokumenty sdes.'],
 ['Unterwegs','Wo ist die Toilette?','Unde este toaleta?','Къде е тоалетната?|Kade e toaletnata?','Ku është tualeti?','Где туалет?|Gde tualet?'],
 ['Unterwegs','Wir brauchen Diesel.','Avem nevoie de motorină.','Трябва ни дизел.|Trjabwa ni disel.','Na duhet naftë.','Нам нужно дизельное топливо.|Nam nuschno diselnoje toplivo.'],
 ['Notfall','Wir brauchen eine Werkstatt.','Avem nevoie de un service auto.','Трябва ни автосервиз.|Trjabwa ni awtoserwis.','Na duhet një servis makinash.','Нам нужен автосервис.|Nam nuschen awtoserwis.'],
 ['Notfall','Ich brauche einen Arzt.','Am nevoie de un medic.','Трябва ми лекар.|Trjabwa mi lekar.','Kam nevojë për një mjek.','Мне нужен врач.|Mne nuschen wratsch.'],
 ['Notfall','Bitte rufen Sie einen Krankenwagen.','Vă rog să chemați o ambulanță.','Моля, повикайте линейка.|Molja, powikajte linejka.','Ju lutem thërrisni një ambulancë.','Пожалуйста, вызовите скорую помощь.|Paschalusta, wysowite skoruju pomoschtsch.'],
 ['Notfall','Wir hatten einen Unfall.','Am avut un accident.','Имахме катастрофа.|Imachme katastrofa.','Patëm një aksident.','У нас авария.|U nas awarija.']];
var SPI={ro:2,bg:3,sq:4,ru:5},spLang='',spQ='';
function spSplit(v){var p=String(v).split('|');return {t:p[0],tr:p[1]||''};}
function spDraw(){var host=$('spbody');if(!host)return;var pref=SPREG[regionOf()]||[],langs=pref.concat(Object.keys(SPL).filter(function(k){return pref.indexOf(k)<0;}));
 if(!spLang||!SPL[spLang])spLang=langs[0];var q=spQ.toLowerCase(),i=SPI[spLang],last='';
 var h='<div class="seg sptabs" role="group" aria-label="Sprache">'+langs.map(function(k){return '<button type="button" data-spl="'+k+'" aria-pressed="'+(k===spLang)+'">'+esc(SPL[k].n)+'</button>';}).join('')+'</div>'
  +'<input type="search" id="spq" placeholder="Suchen, z. B. Toilette" value="'+esc(spQ)+'" aria-label="Sätze durchsuchen">';
 var rows=SPP.filter(function(p){return !q||(p[1]+' '+p[i]).toLowerCase().indexOf(q)>=0;});
 h+=rows.map(function(p,n){var x=spSplit(p[i]),g='';if(p[0]!==last){g='<h3 class="sph">'+esc(p[0])+'</h3>';last=p[0];}
  return g+'<div class="spr"><div class="spde">'+esc(p[1])+'</div><div class="spt" lang="'+spLang+'">'+esc(x.t)+'</div>'+(x.tr?'<div class="sptr">'+esc(x.tr)+'</div>':'')+'<div class="spb"><button type="button" class="mini" data-say="'+SPP.indexOf(p)+'">'+i2('sound')+'Vorlesen</button><button type="button" class="mini" data-show="'+SPP.indexOf(p)+'">'+i2('big')+'Groß zeigen</button></div></div>';}).join('')||'<p class="mute">Nichts gefunden.</p>';
 h+='<p class="small mute">Einfache Sätze zum Zeigen und Vorlesen. Die Übersetzungen sind sorgfältig erstellt, aber nicht von Muttersprachlern geprüft. Die Umschrift ist für deutsche Aussprache gedacht. Ob eine Stimme zum Vorlesen da ist, hängt vom Gerät ab.</p>';
 host.innerHTML=h;var f=$('spq');if(f&&spQ){f.focus();f.setSelectionRange(spQ.length,spQ.length);}}
function spVoice(l){var vs=window.speechSynthesis?speechSynthesis.getVoices():[];return vs.find(function(v){return v.lang&&v.lang.toLowerCase().replace('_','-').indexOf(l.toLowerCase().slice(0,2))===0;})||null;}
$('spbody').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
 if(t.dataset.spl){spLang=t.dataset.spl;spDraw();return;}
 var p=SPP[+(t.dataset.say||t.dataset.show)];if(!p)return;var x=spSplit(p[SPI[spLang]]);
 if(t.dataset.say!=null){if(!window.speechSynthesis){toast('Vorlesen geht in diesem Browser nicht.');return;}var v=spVoice(SPL[spLang].v);if(!v){toast('Auf diesem Gerät ist keine Stimme für '+SPL[spLang].n+' installiert. Nutze „Groß zeigen“.');}
  speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(x.t);u.lang=SPL[spLang].v;if(v)u.voice=v;u.rate=0.9;speechSynthesis.speak(u);return;}
 var o=$('spbig');o.innerHTML='<div class="spbt" lang="'+spLang+'">'+esc(x.t)+'</div>'+(x.tr?'<div class="spbtr">'+esc(x.tr)+'</div>':'')+'<div class="spbde">'+esc(p[1])+'</div><button type="button" class="mini" data-spclose>Schließen</button>';o.hidden=false;});
$('spbody').addEventListener('input',function(e){if(e.target.id==='spq'){spQ=e.target.value;spDraw();}});
document.body.appendChild($('spbig'));
$('spbig').addEventListener('click',function(e){if(e.target.closest('[data-fdel]'))return;$('spbig').hidden=true;});
if(window.speechSynthesis){try{speechSynthesis.getVoices();}catch(e){}}

/* ===== Fotos je Abgabe ===== */
var FDB=null,FURL={};
function fdb(){if(FDB)return FDB;FDB=new Promise(function(res,rej){try{var q=indexedDB.open('roadbook-fotos',1);q.onupgradeneeded=function(){q.result.createObjectStore('f',{keyPath:'id'});};q.onsuccess=function(){res(q.result);};q.onerror=function(){rej(q.error);};}catch(e){rej(e);}});FDB.catch(function(){FDB=null;});return FDB;}
function fTx(mode,fn){return fdb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction('f',mode),rq=fn(tx.objectStore('f'));tx.oncomplete=function(){res(rq?rq.result:undefined);};tx.onabort=tx.onerror=function(){rej(tx.error||Error('Foto nicht gespeichert'));};});});}
var FMEM={};
async function fPut(o){FMEM[o.id]=o;try{await fTx('readwrite',function(s){return s.put(o);});delete FMEM[o.id];}catch(e){}}
async function fGetLocal(id){if(FMEM[id])return FMEM[id];try{return await fTx('readonly',function(s){return s.get(id);});}catch(e){return null;}}
async function fDel(id){delete FMEM[id];if(FURL[id]){URL.revokeObjectURL(FURL[id]);delete FURL[id];}try{await fTx('readwrite',function(s){return s.delete(id);});}catch(e){}}
async function fUpload(f){if(!C.konvoi||!C.key||!C.client)return false;var o=await fGetLocal(f.id);if(!o||!o.data)return false;
 return uploadAttachment(f.id,await abEncBuf(o.data,C.key));}
function fFetch(id){return fetchAttachment(false,id)}
async function fotoUrl(f){if(FURL[f.id])return FURL[f.id];var o=await fGetLocal(f.id);if((!o||!o.data)&&f.up){try{o=await fFetch(f.id);}catch(e){o=null;}}if(!o||!o.data)return '';FURL[f.id]=URL.createObjectURL(new Blob([o.data],{type:'image/jpeg'}));return FURL[f.id];}
async function fotoBytes(f){var o=await fGetLocal(f.id);if((!o||!o.data)&&f.up){try{o=await fFetch(f.id);}catch(e){o=null;}}return o&&o.data?new Uint8Array(o.data):null;}
function fotoStrip(a){var F=a.fotos||[];return '<div class="afoto">'+F.map(function(f){return '<button type="button" class="aft" data-fid="'+esc(f.id)+'" aria-label="Foto ansehen"><img alt="" data-fimg="'+esc(f.id)+'"></button>';}).join('')
 +(F.length<8?'<label class="aftadd">'+i2('cam')+'<span>Foto</span><input type="file" accept="image/*" data-fadd hidden></label>':'')+'</div>';}
function fotoFill(root){if(!root)return;root.querySelectorAll('img[data-fimg]').forEach(function(img){var id=img.dataset.fimg,f=null;S.abgaben.forEach(function(a){(a.fotos||[]).forEach(function(x){if(x.id===id)f=x;});});if(!f)return;
 fotoUrl(f).then(function(u){if(u)img.src=u;else img.closest('.aft,.brft')&&img.closest('.aft,.brft').classList.add('miss');});});}
async function fotoShrink(file){var url=URL.createObjectURL(file);try{var img=await new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i);};i.onerror=rej;i.src=url;});
  var M=1280,w=img.naturalWidth,h=img.naturalHeight,s=Math.min(1,M/Math.max(w,h)),cv=document.createElement('canvas');cv.width=Math.round(w*s);cv.height=Math.round(h*s);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
  var blob=await new Promise(function(res){cv.toBlob(res,'image/jpeg',0.8);});if(blob.size>360000){const smaller=await cvJpg(cv,.72);if(smaller.size<blob.size)blob=smaller}if(file.type==='image/jpeg'&&s===1&&file.size<blob.size)blob=file;return {buf:await blob.arrayBuffer(),w:cv.width,h:cv.height};}finally{URL.revokeObjectURL(url);}}
async function fotoSync(){if(!C.konvoi||C.offlineSid||navigator.onLine===false||fotoSync.busy)return;fotoSync.busy=true;try{for(var i=0;i<S.abgaben.length;i++){var a=S.abgaben[i],ch=false;for(var j=0;j<(a.fotos||[]).length;j++){var f=a.fotos[j];if(f.up)continue;try{if(await fUpload(f)){f.up=true;ch=true;}}catch(e){}}if(ch)touch('abgabe:'+a.id);}}finally{fotoSync.busy=false;}}
setInterval(function(){if(navigator.onLine!==false)fotoSync();},60000);
$('abglist').addEventListener('change',async function(e){var t=e.target;if(!t.hasAttribute('data-fadd')||!t.files||!t.files[0])return;var a=abgOf(t);if(!a)return;
 try{var link={centre:a.centre||'',datum:a.datum||'',tour:a.tour||S.tour||''};var r=await fotoShrink(t.files[0]),f={...link,id:'foto-'+rid(),w:r.w,h:r.h,size:r.buf.byteLength,t:Date.now(),up:false};if(!S.abgaben.includes(a))return toast('Abgabe geändert. Foto erneut wählen.');await fPut({id:f.id,data:r.buf});if(!a.fotos)a.fotos=[];a.fotos.push(f);touch('abgabe:'+a.id);drawAbg();toast(FMEM[f.id]?'Foto nur im Arbeitsspeicher · Speicherplatz prüfen':'Foto gespeichert.');deviceQueue();fotoSync();}
 catch(x){toast('Das Foto konnte nicht gelesen werden.');}t.value='';});
$('abglist').addEventListener('click',function(e){var b=e.target.closest('[data-fid]');if(!b)return;fotoView(b.dataset.fid);});
function fotoFind(id){var r=null;S.abgaben.forEach(function(a){(a.fotos||[]).forEach(function(f){if(f.id===id)r={a:a,f:f};});});return r;}
async function fotoView(id){var x=fotoFind(id);if(!x)return;var u=await fotoUrl(x.f),o=$('spbig');
 o.innerHTML=(u?'<img class="fvimg" src="'+u+'" alt="Foto der Abgabe">':'<p>Das Foto ist auf diesem Gerät nicht vorhanden.</p>')+'<div class="fvcap">'+esc(x.a.ort||'Abgabe')+(x.a.datum?', '+dde(x.a.datum):'')+'</div><div class="fvb"><button type="button" class="mini danger" data-fdel="'+esc(id)+'">Foto löschen</button><button type="button" class="mini" data-spclose>Schließen</button></div>';o.hidden=false;}
$('spbig').addEventListener('click',function(e){var d=e.target.closest('[data-fdel]');if(!d)return;var x=fotoFind(d.dataset.fdel);if(!x)return;
 x.a.fotos=x.a.fotos.filter(function(f){return f!==x.f;});fDel(x.f.id);if(x.f.up&&C.konvoi&&C.client)C.client.rpc('mappe_datei_loeschen',dbArgs({p_id:x.f.id})).then(function(){},function(){});
 touch('abgabe:'+x.a.id);$('spbig').hidden=true;drawAbg();if(APP.pid==='bericht')drawBericht();toast('Foto gelöscht.');});
function brFotos(){var host=$('brbody');if(!host)return;var old=$('br-foto');if(old)old.remove();var L=[];S.abgaben.forEach(function(a){(a.fotos||[]).forEach(function(f){L.push({a:a,f:f});});});if(!L.length)return;
 var s=document.createElement('section');s.className='brsec';s.id='br-foto';
 s.innerHTML=brSecHead('','cam','idot','Fotos der Abgaben','Fotos aus den Abgaben. Mit dem Haken legst du fest, welche ins PDF kommen.')+'<div class="brfg">'+L.map(function(x){return '<label class="brft"><img alt="" data-fimg="'+esc(x.f.id)+'"><span><input type="checkbox" data-fpdf="'+esc(x.f.id)+'"'+(x.f.reportApproved&&!x.f.nopdf?' checked':'')+'> '+esc(x.a.ort||'Abgabe')+(x.a.datum?', '+dsh(x.a.datum):'')+'</span></label>';}).join('')+'</div>';
 var st=$('br-stat');if(st&&st.parentNode===host)host.insertBefore(s,st);else host.appendChild(s);fotoFill(s);}
document.addEventListener('change',function(e){var t=e.target;if(!t.dataset||!t.dataset.fpdf)return;var x=fotoFind(t.dataset.fpdf);if(!x)return;x.f.reportApproved=t.checked;if(t.checked)delete x.f.nopdf;else x.f.nopdf=true;touch('abgabe:'+x.a.id);});
var _drawBericht=drawBericht;drawBericht=function(){_drawBericht.apply(this,arguments);try{brFotos();}catch(e){}};
async function fotoPdfList(){var out=[];for(var i=0;i<S.abgaben.length;i++){var a=S.abgaben[i];for(var j=0;j<(a.fotos||[]).length;j++){var f=a.fotos[j];if(!f.reportApproved||f.nopdf)continue;var b=await fotoBytes(f);if(b)out.push({a:a,f:f,b:b});if(out.length>=24)return out;}}return out;}

/* ===== Jahresvergleich ===== */
function jvS(){if(!Array.isArray(S.archiv))S.archiv=[];return S.archiv;}
function jvCur(){var d=brStatData(),y=+(String(S.date||'').slice(0,4))||new Date().getFullYear();return {y:y,tour:tourLabel()||'',pk:Math.round(d.ab||d.ld||0),km:Math.round(d.km||0),fz:(d.fz.pkw||0)+(d.fz.lkw||0)+(d.fz.bus||0),mf:d.mf||d.pers||0,tage:d.tage||0,orte:d.orte.length,cur:true};}
function jvRows(){var c=jvCur(),L=jvS().filter(function(r){return r.y!==c.y;}).map(function(r){return Object.assign({},r);});if(c.pk||c.km)L.push(c);return L.sort(function(a,b){return a.y-b.y;});}
function jvSnap(){var c=jvCur();if(!c.pk&&!c.km)return false;var A=jvS(),i=A.findIndex(function(r){return r.y===c.y;});delete c.cur;if(i>=0)A[i]=c;else A.push(c);touch('archiv');return true;}
function jvHtml(){var R=jvRows(),A=jvS().filter(function(r){return !r.ja;});var h='<div class="bsc jvc"><h4>Jahresvergleich</h4>';
 if(R.length>1){var mx=Math.max.apply(null,R.map(function(r){return r.pk;}))||1;
  h+='<div class="jvbars">'+R.map(function(r){return '<div class="jvb'+(r.cur?' cur':'')+'"><b>'+brN(r.pk)+'</b><i style="height:'+Math.max(3,r.pk/mx*100).toFixed(1)+'%"></i><span>'+r.y+'</span></div>';}).join('')+'</div><p class="small mute" style="margin:4px 0 8px">Päckchen je Jahr'+(R.some(function(r){return r.cur;})?', dieses Jahr hervorgehoben':'')+'</p>';
  h+='<div class="scroll"><table class="jvt"><thead><tr><th>Jahr</th><th>Päckchen</th><th>km</th><th>Fahrzeuge</th><th>Personen</th><th>Tage</th></tr></thead><tbody>'+R.map(function(r){var f=function(v){return v?brN(v):'–';};return '<tr'+(r.cur?' class="cur"':'')+'><td>'+r.y+'</td><td>'+f(r.pk)+'</td><td>'+f(r.km)+'</td><td>'+f(r.fz)+'</td><td>'+f(r.mf)+'</td><td>'+f(r.tage)+'</td></tr>';}).join('')+'</tbody></table></div>';}
 else h+='<p class="small mute">Noch keine früheren Jahre. Trage Vorjahre unten ein, dann erscheint hier der Vergleich.</p>';
 h+='<details class="jvman"><summary>Jahre verwalten</summary>'+(A.length?'<ul class="jvl">'+A.slice().sort(function(a,b){return b.y-a.y;}).map(function(r){return '<li><b>'+r.y+'</b> '+brN(r.pk||0)+' Päckchen'+(r.km?' · '+brN(r.km)+' km':'')+' <button type="button" class="mini danger" data-jvdel="'+r.y+'">Entfernen</button></li>';}).join('')+'</ul>':'')
  +'<button type="button" class="mini" data-jvsnap>Dieses Jahr ins Archiv übernehmen</button><form class="jvf" data-jvadd><label>Jahr<input name="y" type="number" min="1990" max="2100" inputmode="numeric" required></label><label>Päckchen<input name="pk" type="number" min="0" inputmode="numeric" required></label><label>km<input name="km" type="number" min="0" inputmode="numeric"></label><label>Fahrzeuge<input name="fz" type="number" min="0" inputmode="numeric"></label><label>Personen<input name="mf" type="number" min="0" inputmode="numeric"></label><label>Tage<input name="tage" type="number" min="0" inputmode="numeric"></label><button type="submit" class="mini">Jahr speichern</button></form>'
  +'<p class="small mute">Hier trägst du frühere Jahre von Hand nach. Ausführlich mit Abrechnung, Etappen und Hotels steht alles im <button type="button" class="linkbtn" data-open="einst">Jahresarchiv</button>. Das Archiv bleibt beim Leeren des Roadbooks erhalten.</p></details></div>';
 return h;}
var _brStatHtml=brStatHtml;brStatHtml=function(){var h=_brStatHtml.apply(this,arguments),j=jvHtml();var k=h.lastIndexOf('</div>');return k>0?h.slice(0,k)+j+h.slice(k):h+j;};
document.addEventListener('click',function(e){var t=e.target.closest('[data-jvsnap],[data-jvdel]');if(!t)return;
 if(t.hasAttribute('data-jvsnap')){if(jvSnap())toast('Dieses Jahr ist im Archiv.');else toast('Noch keine Päckchen oder Strecke für dieses Jahr.');}
 else{var y=+t.dataset.jvdel;S.archiv=(S.archiv||[]).filter(function(r){return r.y!==y;});touch('archiv');}
 if(APP.pid==='bericht')drawBericht();});
document.addEventListener('submit',function(e){var f=e.target;if(!f.hasAttribute||!f.hasAttribute('data-jvadd'))return;e.preventDefault();var g=function(n){return Math.max(0,Math.round(num(f.elements[n].value)));},y=g('y');if(y<1990||y>2100)return;
 var r={y:y,pk:g('pk'),km:g('km'),fz:g('fz'),mf:g('mf'),tage:g('tage')},A=jvS(),i=A.findIndex(function(x){return x.y===y;});if(i>=0)A[i]=r;else A.push(r);touch('archiv');if(APP.pid==='bericht')drawBericht();toast('Jahr '+y+' gespeichert.');});

/* ===== Kostenübersicht ===== */
var KUG=[['Kraftstoff',['Diesel','Benzin','AdBlue']],['Maut und Vignetten',['Brückenmaut','LKW Streckenmaut','PKW Vignette']],['Übernachtung',['Hotel']],['Verpflegung',['Verpflegung']],['Fähre',['Fähre']],['Parken',['Parkgebühr']],['Material',['Material']]];
function kuData(){var rows=(typeof ab!=='undefined'&&ab&&ab.rows)?ab.rows:[],g={},tot=0,miss=0,n=0;
 rows.forEach(function(r){if(r.art==='Mitfahrerbeitrag')return;var e=abEur(r),bt=String(r.betrag||'').trim();if(!bt)return;n++;if(e==null){miss++;return;}var G=KUG.find(function(x){return x[1].indexOf(r.art)>=0;}),k=G?G[0]:'Sonstiges';g[k]=(g[k]||0)+e;tot+=e;});
 var SD=brStatData(),B=beitrSum(abBList());
 var fz=(SD.fz.pkw||0)+(SD.fz.lkw||0)+(SD.fz.bus||0),pers=Math.max(abBList().length,SD.mf||0,SD.pers||0),pk=SD.ab||SD.ld||0,lit=0;SD.tank.forEach(function(t){lit+=t.D+t.B;});var ml=tkScopeLit();if(ml!=null)lit=ml;
 var cats=KUG.map(function(x){return x[0];}).concat(['Sonstiges']).filter(function(k){return g[k];}).map(function(k){return {k:k,v:g[k]};}).sort(function(a,b){return b.v-a.v;});
 return {tot:tot,cats:cats,miss:miss,n:n,km:SD.km,pk:pk,fz:fz,pers:pers,tage:SD.tage,lit:lit,beitr:B.sum,beitrN:B.paid,tour:abMulti()?abScopeTxt():(tourLabel()||S.name||'Konvoi'),split:kuSplit(),von:S.date,bis:(S.rueck&&S.rueck.date)||''};}
function kuEur(v){return (Math.round(v*100)/100).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';}
function kuDraw(){var host=$('kubody');if(!host)return;var d=kuData();if(!host.parentNode.querySelector('[data-finance]')&&!(C.konvoi&&C.role==='helfer'))host.insertAdjacentHTML('beforebegin',financeButton());
 if(!d.n){host.innerHTML=emptyBox('chart','Noch keine Ausgaben','Sobald Ausgaben mit Betrag eingetragen sind, entsteht hier die Übersicht für die Geschäftsführung.','Ausgabe eintragen','auslagen');return;}
 var per=function(div,unit){return div?kuEur(d.tot/div)+' '+unit:'–';};
 var k=[[kuEur(d.tot),'Ausgaben gesamt'],[per(d.km,'je km'),d.km?brN(d.km)+' km Strecke':'Strecke fehlt'],[per(d.pk,'je Päckchen'),d.pk?brN(d.pk)+' Päckchen':'Päckchen fehlen'],[per(d.fz,'je Fahrzeug'),d.fz?d.fz+' Fahrzeuge':'Fahrzeuge fehlen'],[per(d.pers,'je Person'),d.pers?d.pers+' Personen':'Personen fehlen']];
 var mx=d.cats.length?d.cats[0].v:1;
 host.innerHTML='<p class="small mute">'+esc(d.tour)+(d.von?' · '+dde(d.von)+(d.bis?' bis '+dde(d.bis):''):'')+'</p><div class="kukpi">'+k.map(function(x,i){return '<div'+(i?'':' class="main"')+'><b>'+x[0]+'</b><span>'+esc(x[1])+'</span></div>';}).join('')+'</div>'
  +'<h3 class="kuh">Nach Art</h3>'+d.cats.map(function(c){return '<div class="kurow"><span class="kul">'+esc(c.k)+'</span><span class="kubar"><i style="width:'+(c.v/mx*100).toFixed(1)+'%"></i></span><b>'+kuEur(c.v)+'</b><span class="kup">'+Math.round(c.v/d.tot*100)+' %</span></div>';}).join('')
  +(d.beitr?'<h3 class="kuh">Einnahmen</h3><div class="kurow"><span class="kul">Mitfahrerbeiträge</span><span class="kubar"></span><b>'+kuEur(d.beitr)+'</b><span class="kup">'+d.beitrN+'×</span></div><div class="kurow sum"><span class="kul">Ausgaben abzüglich Beiträge</span><span class="kubar"></span><b>'+kuEur(d.tot-d.beitr)+'</b><span class="kup"></span></div>':'')
  +(d.split&&d.split.length?'<h3 class="kuh">Nach Touren</h3>'+d.split.map(function(x){return '<div class="kurow sum"><span class="kul">'+esc(x.t||'gemeinsam')+'</span><span class="kubar"></span><b>'+kuEur(x.aus-x.beitr)+'</b><span class="kup">'+(x.n?x.n+' P.':'')+'</span></div><div class="kusub">Ausgaben '+kuEur(x.aus)+(x.beitr?' · Beiträge '+kuEur(x.beitr):'')+'</div>';}).join(''):'')
  +(d.lit?'<p class="small mute">Getankt laut Tankprotokoll: '+brN(d.lit)+' Liter'+(d.km?' · '+(d.lit/d.km*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' l je 100 km über alle Fahrzeuge':'')+'</p>':'')
  +(d.miss?'<p class="small warn">'+plural(d.miss,'Position hat','Positionen haben')+' keinen Umrechnungskurs und fehlen in der Summe.</p>':'')
  +'<p class="small mute">Die Übersicht und das PDF enthalten nur Summen. Namen, Belegtexte und Bankdaten kommen nicht hinein.</p><div class="stact"><button type="button" class="primary" id="kuPdf">'+i2('pdf')+'Als PDF für die Geschäftsführung</button></div><p class="small" id="kumsg"></p>';}
async function kuPdf(){if(billError()){toast(billError());return;}var m=$('kumsg'),bt=$('kuPdf');if(bt)bt.disabled=true;if(m)m.textContent='PDF wird erstellt …';
 try{await needLib('pdf');var P0=window.PDFLib,d=kuData(),doc=await P0.PDFDocument.create(),F=await doc.embedFont(P0.StandardFonts.Helvetica),B=await doc.embedFont(P0.StandardFonts.HelveticaBold);
  var W=595.28,H=841.89,MG=50,CW=W-2*MG,ink=P0.rgb(0.07,0.12,0.1),mute=P0.rgb(0.36,0.43,0.4),soft=P0.rgb(0.94,0.96,0.95),acc=P0.rgb(0.11,0.36,0.27),white=P0.rgb(1,1,1),pg=doc.addPage([W,H]),y=H;
  var tx=function(s,x,yy,sz,b,c){s=wa(s);if(s)pg.drawText(s,{x:x,y:yy,size:sz,font:b?B:F,color:c||ink});},rt=function(s,x,yy,sz,b,c){s=wa(s);tx(s,x-(b?B:F).widthOfTextAtSize(s,sz),yy,sz,b,c);};
  doc.setTitle(wa('Kostenübersicht '+d.tour));doc.setCreator('Roadbook Weihnachtspäckchenkonvoi');
  pg.drawRectangle({x:0,y:H-96,width:W,height:96,color:acc});tx('Kostenübersicht',MG,H-50,24,true,white);tx(d.tour+(d.von?' · '+dde(d.von)+(d.bis?' bis '+dde(d.bis):''):''),MG,H-72,11,false,white);y=H-130;
  var per=function(div,u){return div?kuEur(d.tot/div)+' '+u:'–';},K=[[kuEur(d.tot),'Ausgaben gesamt'],[per(d.km,'je km'),d.km?brN(d.km)+' km':'Strecke fehlt'],[per(d.pk,'je Päckchen'),d.pk?brN(d.pk)+' Päckchen':'Päckchen fehlen'],[per(d.fz,'je Fahrzeug'),d.fz?d.fz+' Fahrzeuge':'Fahrzeuge fehlen'],[per(d.pers,'je Person'),d.pers?d.pers+' Personen':'Personen fehlen']];
  var hx=function(h){return P0.rgb(parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255);};
  var PAL=['#1d6b52','#2f6fd6','#e08a1e','#c2477a','#7b4fc9','#1f9aa3','#c9a227','#d4553a','#5b8a3c','#8a6d55','#4a6075'].map(hx),tint=function(c,f){return P0.rgb(c.red+(1-c.red)*f,c.green+(1-c.green)*f,c.blue+(1-c.blue)*f);};
  var KC=[acc,PAL[1],PAL[2],PAL[3],PAL[4]];
  var bw=(CW-4*8)/5;K.forEach(function(k,i){var x=MG+i*(bw+8),c=KC[i];pg.drawRectangle({x:x,y:y-54,width:bw,height:54,color:i?tint(c,0.88):acc});if(i)pg.drawRectangle({x:x,y:y-4,width:bw,height:4,color:c});var s=11.5;while(B.widthOfTextAtSize(wa(k[0]),s)>bw-12&&s>7)s-=0.5;tx(k[0],x+6,y-22,s,true,i?c:white);tx(k[1],x+6,y-40,8,false,i?mute:white);});y-=84;
  var head=function(t,c){pg.drawRectangle({x:MG,y:y-2,width:4,height:14,color:c});tx(t,MG+10,y,13,true);y-=10;pg.drawLine({start:{x:MG,y:y},end:{x:MG+CW,y:y},thickness:0.5,color:mute});y-=18;};
  head('Ausgaben nach Art',acc);
  var R=62,r0=36,cx=MG+R+4,cy=y-R+8,ang=0,seg=function(a0,a1,c){var st=a0;while(st<a1-1e-9){var en=Math.min(a1,st+Math.PI/2),f=function(rr,a){return (rr*Math.sin(a)).toFixed(2)+' '+(-rr*Math.cos(a)).toFixed(2);};
   pg.drawSvgPath('M '+f(R,st)+' A '+R+' '+R+' 0 0 1 '+f(R,en)+' L '+f(r0,en)+' A '+r0+' '+r0+' 0 0 0 '+f(r0,st)+' Z',{x:cx,y:cy,color:c});st=en;}};
  d.cats.forEach(function(c,i){var a1=ang+2*Math.PI*(d.tot?c.v/d.tot:0);seg(ang,a1,PAL[i%PAL.length]);ang=a1;});if(d.cats.length>1){ang=0;d.cats.forEach(function(c){pg.drawLine({start:{x:cx+(r0-1)*Math.sin(ang),y:cy+(r0-1)*Math.cos(ang)},end:{x:cx+(R+1)*Math.sin(ang),y:cy+(R+1)*Math.cos(ang)},thickness:1.2,color:white});ang+=2*Math.PI*(d.tot?c.v/d.tot:0);});}
  var tt=kuEur(d.tot),ts=10;while(B.widthOfTextAtSize(wa(tt),ts)>2*r0-8&&ts>6)ts-=0.5;tx(tt,cx-B.widthOfTextAtSize(wa(tt),ts)/2,cy-2,ts,true);tx('gesamt',cx-F.widthOfTextAtSize('gesamt',7.5)/2,cy-12,7.5,false,mute);
  var y0=y,LX=MG+2*R+26,BX=LX+100,BW=MG+CW-110-BX,mx=d.cats.length?d.cats[0].v:1;
  d.cats.forEach(function(c,i){var col=PAL[i%PAL.length];pg.drawRectangle({x:LX,y:y-1,width:8,height:8,color:col});tx(c.k,LX+13,y,9.5,true);pg.drawRectangle({x:BX,y:y-2,width:BW,height:10,color:tint(col,0.85)});pg.drawRectangle({x:BX,y:y-2,width:Math.max(2,BW*c.v/mx),height:10,color:col});rt(kuEur(c.v),MG+CW-40,y,10,true);rt(Math.round(c.v/d.tot*100)+' %',MG+CW,y,9.5,true,col);y-=20;});
  y=Math.min(y,y0-2*R+4);y-=6;pg.drawLine({start:{x:MG,y:y+8},end:{x:MG+CW,y:y+8},thickness:0.5,color:mute});tx('Summe',MG,y-6,11,true);rt(kuEur(d.tot),MG+CW-40,y-6,11,true);y-=34;
  if(d.beitr){var GR=hx('#2e8b57'),RD=hx('#d4553a'),BL=hx('#2f6fd6'),net=d.tot-d.beitr,m2=Math.max(d.tot,d.beitr,Math.abs(net))||1,BX2=MG+170,BW2=CW-170-110;head('Einnahmen',GR);
   [['Ausgaben gesamt',d.tot,RD],['Mitfahrerbeiträge ('+d.beitrN+')',d.beitr,GR],['Ausgaben abzüglich Beiträge',net,BL]].forEach(function(r,i){tx(r[0],MG,y,10.5,i===2);pg.drawRectangle({x:BX2,y:y-2,width:BW2,height:10,color:tint(r[2],0.85)});pg.drawRectangle({x:BX2,y:y-2,width:Math.max(2,BW2*Math.abs(r[1])/m2),height:10,color:r[2]});rt(kuEur(r[1]),MG+CW-40,y,10.5,true,i===1?GR:ink);y-=20;});y-=14;}
  if(d.split&&d.split.length){head('Nach Touren',PAL[4]);var m3=Math.max.apply(null,d.split.map(function(x){return Math.max(x.aus,x.beitr);}))||1,BX3=MG+120,BW3=CW-120-110,GR2=hx('#2e8b57');
   d.split.forEach(function(x,i){var col=PAL[(i+1)%PAL.length];pg.drawRectangle({x:MG,y:y-1,width:8,height:8,color:col});tx(x.t||'gemeinsam',MG+13,y,10.5,true);
    pg.drawRectangle({x:BX3,y:y+1,width:Math.max(2,BW3*x.aus/m3),height:7,color:col});if(x.beitr)pg.drawRectangle({x:BX3,y:y-6,width:Math.max(2,BW3*x.beitr/m3),height:5,color:GR2});
    rt(kuEur(x.aus-x.beitr),MG+CW-40,y,10.5,true);y-=24;});
   tx('Balken: Ausgaben je Tour, darunter grün die Beiträge. Rechts der Saldo.',MG,y+4,8,false,mute);y-=18;}
  if(d.lit){tx('Getankt laut Tankprotokoll: '+brN(d.lit)+' Liter'+(d.km?', '+(d.lit/d.km*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' l je 100 km über alle Fahrzeuge':''),MG,y,10,false,mute);y-=18;}
  if(d.miss){tx(d.miss+(d.miss===1?' Position ist':' Positionen sind')+' ohne Umrechnungskurs und nicht in der Summe.',MG,y,10,false,mute);y-=18;}
  tx('Nur Summen, ohne personenbezogene Daten. Erstellt am '+dde(new Date().toISOString().slice(0,10))+' mit dem Roadbook Weihnachtspäckchenkonvoi.',MG,40,8,false,mute);
  var bytes=await doc.save(),blob=new Blob([bytes],{type:'application/pdf'}),fn='Kostenuebersicht-'+(d.tour.replace(/[^\wäöüÄÖÜß-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')||'Konvoi')+'.pdf';
  var dl=typeof dlP!=='undefined'&&dlP?await dlP:null;
  if(dl){try{await dl.save({filename:fn,data:blob});if(m)m.innerHTML='<span class="ok">PDF gespeichert.</span>';}catch(e){if(m)m.textContent='Speichern abgebrochen.';}}
  else{var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);if(m)m.innerHTML='<span class="ok">PDF erstellt.</span> '+esc(fn);}
 }catch(e){if(m)m.textContent='PDF konnte nicht erstellt werden: '+(e.message||e);}if(bt)bt.disabled=false;}
$('kubody').addEventListener('click',function(e){if(e.target.closest('#kuPdf'))kuPdf();});

/* ===== Rollen: Planung und Päckchen-Zugang ===== */
var ROP=['konvoi','strecke','unterkunft','infos','mfl','fahrzeuge','fahrplan','kontakte','check','ladeliste'],IVR='helfer';
function applyRole(){var h=!!(C.konvoi&&C.role==='helfer');document.body.classList.toggle('helfer',h);if($('jarch'))jaRender(jaCache());
 ROP.forEach(function(pid){var x=itemOf(pid);if(!x||!x.it.el)return;var p=x.it.el,fs=null;for(var i=0;i<p.children.length;i++)if(p.children[i].classList.contains('rofs'))fs=p.children[i];
  if(h&&!fs){fs=document.createElement('fieldset');fs.className='rofs';[].slice.call(p.children).filter(function(c){return c.tagName!=='H2';}).forEach(function(c){fs.appendChild(c);});
   var n=document.createElement('p');n.className='rohint';n.textContent='Nur ansehen. Diesen Bereich bearbeitet die Planung.';p.appendChild(n);p.appendChild(fs);}
  if(fs){fs.disabled=h;var hn=p.querySelector(':scope > .rohint');if(hn)hn.hidden=!h;}});
 var tb=$('tab-abrechnung');if(tb)tb.hidden=h;if(h&&APP.tab==='abrechnung'){if(APP.pid)closePanel(false);setTab('paeckchen');}
 var rh=$('rolehint');if(rh){rh.hidden=!h;rh.textContent='Päckchen-Zugang: Du erfasst Päckchen-Abgaben mit Fotos und siehst die Planung. Ladelisten, Planung und Abrechnung bearbeitet die Tourleitung.';}
 try{tilesRefresh();}catch(e){}}
var IVLINK=null;
function ivRoleTxt(r){return r==='planer'?'Planung':'Mitfahrer und Kraftfahrer';}
function ivDraw(){var inM=!!C.konvoi;$('ivrole').hidden=!inM||!!IVLINK;$('ivtext').hidden=!!IVLINK;$('ivrole').querySelectorAll('[data-ivr]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.ivr===IVR));});
 $('ivtext').textContent=IVR==='planer'?'Planung: sieht und bearbeitet alles, auch Ladelisten und Abrechnung, und kann selbst Leute einladen. Nur für Konvoi-, Team- und Tourleitung und Geschäftsführung.'
  :'Mitfahrer und Kraftfahrer: sehen das Roadbook und erfassen Päckchen-Abgaben mit Fotos. Sie können keine Ladelisten hochladen oder löschen und weder die Planung noch die Abrechnung bearbeiten.';
 $('ivform').hidden=!!IVLINK;$('ivres').hidden=!IVLINK;$('ivmore').hidden=!IVLINK;if(!IVLINK)return;
 var u=IVLINK.u,txt='Hallo '+IVLINK.n+', hier ist dein persönlicher Link zum Roadbook Weihnachtspäckchenkonvoi'+(regionSub()?' ('+regionSub()+')':'')+'. Bitte nicht weitergeben:\n'+u;
 $('ivfor').innerHTML='Persönlicher Link für <b>'+esc(IVLINK.n)+'</b> · '+esc(ivRoleTxt(IVLINK.r));
 $('ilink').value=u;$('ishare').hidden=!navigator.share;try{$('iqr').innerHTML=qrLater(u,200)+'<span class="small mute">Mit der Handy-Kamera scannen</span>';}catch(e){$('iqr').innerHTML='';}
 $('iwa').href='https://wa.me/?text='+encodeURIComponent(txt);$('isms').href='sms:?&body='+encodeURIComponent(txt);
 $('imail').href='mailto:?subject='+encodeURIComponent('Dein Link zum Roadbook Weihnachtspäckchenkonvoi')+'&body='+encodeURIComponent(txt);$('v-invite')._txt=txt;}
async function mitStatus(){var r=await C.client.rpc('mappe_status',dbArgs({}));if(r.error)throw r.error;var d=r.data&&r.data[0];C.pflicht=!!(d&&d.pflicht);return d;}
var _showInvite=showInvite;showInvite=async function(){_showInvite();IVR='helfer';IVLINK=null;$('ivwho').value='';$('ivmsg').textContent='';ivDraw();
 var nw=$('ivnew');nw.hidden=true;if(C.konvoi&&C.owner){try{await mitStatus();}catch(e){}if(!C.pflicht){nw.hidden=false;nw.textContent='Ältere gemeinsame Links ohne Namen gelten noch. Unter Einstellungen → „Mitglieder und Zugänge“ kannst du sie sperren.';}}};
function ivShowLink(u,n,r){_showInvite();IVR=r;IVLINK={u:u,n:n,r:r};$('ivnew').hidden=true;$('ivmsg').textContent='';ivDraw();}
$('ivrole').addEventListener('click',function(e){var b=e.target.closest('[data-ivr]');if(!b)return;IVR=b.dataset.ivr;ivDraw();});
$('ivmore').addEventListener('click',function(){IVR='helfer';IVLINK=null;$('ivwho').value='';$('ivmsg').textContent='';ivDraw();setTimeout(function(){try{$('ivwho').focus();}catch(e){}},30);});
function hexRand(n){var a=new Uint8Array(n);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(b){return ('0'+b.toString(16)).slice(-2);}).join('');}
$('ivmake').addEventListener('click',async function(){var n=$('ivwho').value.trim();if(!n){$('ivmsg').textContent='Bitte den Namen der Person eintragen.';$('ivwho').focus();return;}
 if(!C.konvoi){$('ivmsg').textContent='Keine gemeinsame Planung offen.';return;}
 var b=this;b.disabled=true;$('ivmsg').textContent='Link wird erstellt …';
 try{var z=hexRand(24),id=rid(),lab=await abEnc({n:n,z:z,r:IVR,von:MYNAME||''},C.key);
  var r=await C.client.rpc('mappe_zugang_anlegen',{p_sid:C.konvoi.id,p_tok:C.tok,p_plan:C.plan||'',p_id:id,p_neu:z,p_rolle:IVR,p_label:lab});if(r.error)throw r.error;
  IVLINK={u:inviteUrl()+'&p='+z,n:n,r:IVR};$('ivmsg').textContent='';ivDraw();}
 catch(e){var m=(e&&e.message)||String(e);$('ivmsg').textContent=/function|schema cache/i.test(m)?'Der Server kennt persönliche Links noch nicht (SQL-Update update-zugaenge.sql fehlt).':'Link konnte nicht erstellt werden: '+m;}
 finally{b.disabled=false;}});
$('ivwho').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();$('ivmake').click();}});

/* Mitglieder und Zugänge (Einstellungen) */
function mitFilter(){
 const q=$('mitSearch').value.toLocaleLowerCase('de').trim(),role=$('mitFilter').value;
 let count=0;
 $('mitbody').querySelectorAll('.mitr').forEach(row=>{
  row.hidden=!!((role&&row.dataset.role!==role)||!row.querySelector('.stn').textContent.toLocaleLowerCase('de').includes(q));
  if(!row.hidden&&!row.classList.contains('rev'))count++;
 });
 $('mitCount').textContent=plural(count,'aktiver Zugang','aktive Zugänge');
}
$('mitbody').addEventListener('input',e=>{if(['mitSearch','mitFilter'].includes(e.target.id))mitFilter()});
function mitChange(id){
 const x=(MIT||[]).find(m=>m.id===id),sid=C.konvoi?.id;
 if(!sid||!C.owner||!x||x.ich||x.widerrufen||!x.z||!['planer','helfer'].includes(x.rolle))return;
 const role=x.rolle==='planer'?'helfer':'planer',d=document.createElement('dialog');
 d.className='mitChange';d.setAttribute('aria-labelledby','mitTitle');
 d.innerHTML='<h2 id="mitTitle">Rolle ändern</h2><b>'+esc(x.n)+'</b><p>'+ivRoleTxt(x.rolle)+' → <strong>'+ivRoleTxt(role)+'</strong></p><p>'+(role==='planer'?'Kann künftig die Planung und Abrechnung bearbeiten und weitere Personen einladen.':'Kann künftig die Planung ansehen und Päckchen-Abgaben erfassen. Der Zugriff auf die Abrechnung entfällt.')+'</p><p>Der bisherige persönliche Link wird gesperrt. Gib den neuen Link anschließend nur dieser Person. Bereits heruntergeladene Daten bleiben auf ihren Geräten.</p><p role="status"></p><div class="row"><button type="button" autofocus>Abbrechen</button><button type="button" class="primary">Rolle ändern und Link ersetzen</button></div>';
 document.body.appendChild(d);d.showModal();
 const [cancel,ok]=d.querySelectorAll('button');
 d.onclose=()=>d.remove();cancel.onclick=()=>d.close();d.oncancel=e=>{if(ok.disabled)e.preventDefault()};
 ok.onclick=async()=>{
  if(!navigator.onLine||!C.owner||C.konvoi?.id!==sid){d.querySelector('[role=status]').textContent='Bitte online verbinden und die Zugänge neu laden.';return;}
  ok.disabled=cancel.disabled=true;
  try{
   const z=hexRand(24),label=await abEnc({n:x.n,z,r:role,von:MYNAME||''},C.key);
   if(C.konvoi?.id!==sid||!C.owner)throw Error();
   const res=await C.client.rpc('mappe_zugang_wechseln',{p_sid:sid,p_tok:C.tok,p_owner:C.ownerSecret,p_alt:id,p_vorher:x.rolle,p_id:rid(),p_neu:z,p_label:label});
   if(res.error)throw res.error;
   d.close();
   if(C.konvoi?.id===sid&&C.owner){drawMit();ivShowLink(inviteUrl()+'&p='+z,x.n,role);}
  }catch(err){
   cancel.disabled=false;cancel.textContent='Schließen';
   d.querySelector('[role=status]').textContent='Wechsel nicht bestätigt. Bitte prüfe die aktuelle Rolle in der Mitgliederliste.';
   if(C.konvoi?.id===sid)drawMit();
  }
 };
}
var MIT=null,mitAsk='';
function relT(ts){if(!ts)return '';var m=Math.round((Date.now()-new Date(ts).getTime())/60000);if(m<15)return 'gerade aktiv';if(m<60)return 'vor '+m+' Min aktiv';var h=Math.round(m/60);if(h<24)return 'vor '+h+' Std aktiv';var d=Math.round(h/24);return d===1?'gestern aktiv':'vor '+d+' Tagen aktiv';}
async function drawMit(){var card=$('mitcard'),host=$('mitbody');if(!card)return;var ok=!!(C.konvoi&&C.client&&C.role==='planer');card.hidden=!ok;if(!ok)return;
 host.innerHTML='<p class="small mute">Lade Mitglieder …</p>';
 try{await mitStatus();var r=await C.client.rpc('mappe_zugaenge',{p_sid:C.konvoi.id,p_tok:C.tok,p_plan:C.plan||''});if(r.error)throw r.error;
  var L=[];for(var i=0;i<(r.data||[]).length;i++){var x=r.data[i],lab={};try{lab=await abDec(x.label,C.key)||{};}catch(e){}L.push({id:x.id,rolle:x.rolle,n:lab.n||'Ohne Namen',z:lab.z||'',von:lab.von||'',erstellt:x.erstellt,zuletzt:x.zuletzt,widerrufen:x.widerrufen,ich:x.ich});}
  MIT=L;mitRender();}
 catch(e){var m=(e&&e.message)||String(e);host.innerHTML='<p class="small warn">'+(/function|schema cache/i.test(m)?'Der Server kennt persönliche Zugänge noch nicht.':'Mitglieder konnten nicht geladen werden: '+esc(m))+'</p>';}}
function mitRender(){var host=$('mitbody'),L=MIT||[],act=L.filter(function(x){return !x.widerrufen;}),gone=L.filter(function(x){return x.widerrufen;});
 var row=function(x){var canRev=!x.widerrufen&&!x.ich&&(C.owner||x.rolle==='helfer');
  return '<div data-role="'+esc(x.rolle)+'" class="mitr'+(x.widerrufen?' rev':'')+'"><span class="stdot kav"><b>'+esc(kInit(x.n)||'?')+'</b></span><span class="stt"><b class="stn">'+esc(x.n)+(x.ich?' (du)':'')+'</b><span class="stm">'+esc(ivRoleTxt(x.rolle))+' · '
   +(x.widerrufen?'widerrufen am '+dde(String(x.widerrufen).slice(0,10)):x.zuletzt?esc(relT(x.zuletzt)):'Link noch nicht geöffnet')+'</span></span>'
   +(x.widerrufen?'':'<span class="mitb">'+(x.z?'<button type="button" class="mini" data-mlink="'+esc(x.id)+'">Link</button>':'')+(C.owner&&!x.ich&&x.z?'<button type="button" class="mini" data-mchange="'+esc(x.id)+'">Rolle ändern</button>':'')+(canRev?'<button type="button" class="mini danger" data-mrev="'+esc(x.id)+'">'+(mitAsk===x.id?'Wirklich widerrufen?':'Widerrufen')+'</button>':'')+'</span>')+'</div>';};
 host.innerHTML=(C.owner?'<p class="small">Du hast diese gemeinsame Planung angelegt und hast immer vollen Zugriff.</p>':'')
  +(C.owner&&!C.pflicht?'<div class="mitold"><p class="small"><b>Ältere gemeinsame Links ohne Namen gelten noch.</b> Wer darüber mitmacht, steht nicht in dieser Liste und lässt sich nicht einzeln widerrufen. Sperre sie, sobald alle einen persönlichen Link haben.</p><button type="button" class="mini danger" data-mold>'+(mitAsk==='old'?'Wirklich alle alten Links sperren?':'Alte gemeinsame Links sperren')+'</button></div>':'')
  +'<details class="mitInfo"><summary>Wer darf was?</summary><p><b>Leitung der gemeinsamen Planung</b> · Alle Rechte, persönliche Rollen wechseln und alte gemeinsame Links sperren.</p><p><b>Planung</b> · Tour, Ladung und Abrechnung bearbeiten, Personen einladen und Päckchen-Zugänge widerrufen.</p><p><b>Mitfahrer und Kraftfahrer</b> · Roadbook ansehen und Päckchen-Abgaben mit Fotos erfassen.</p></details>'
  +'<div class="mitTools"><input id="mitSearch" type="search" placeholder="Name suchen" aria-label="Mitglieder suchen"><select id="mitFilter" aria-label="Nach Rolle filtern"><option value="">Alle Rollen</option><option value="planer">Planung</option><option value="helfer">Mitfahrer und Kraftfahrer</option></select></div><div class="small" id="mitCount" aria-live="polite">'+plural(act.length,'aktiver Zugang','aktive Zugänge')+'</div>'
  +(act.length?act.map(row).join(''):'<p class="small mute">Noch keine persönlichen Links. Lade Leute über „Person einladen“ ein.</p>')
  +(gone.length?'<details class="mitgone"><summary>Widerrufen ('+gone.length+')</summary>'+gone.map(row).join('')+'</details>':'')
  +'<div class="stact"><button type="button" class="primary" data-minv>Person einladen</button></div>'
  +'<p class="small mute">Ein widerrufener Zugang verliert sofort den Zugriff auf die gemeinsamen Daten und sieht keine neuen Änderungen mehr. Was die Person schon auf ihr Gerät geladen hat, kann die App dort nicht löschen.</p>';}
$('mitbody').addEventListener('click',async function(e){var t=e.target.closest('button');if(!t)return;
 if(t.dataset.mchange){mitChange(t.dataset.mchange);return;}
 if(t.hasAttribute('data-minv')){showInvite();return;}
 if(t.dataset.mlink){var x=(MIT||[]).find(function(m){return m.id===t.dataset.mlink;});if(x)ivShowLink(inviteUrl()+'&p='+x.z,x.n,x.rolle);return;}
 if(t.dataset.mrev){var id=t.dataset.mrev;if(mitAsk!==id){mitAsk=id;mitRender();setTimeout(function(){if(mitAsk===id){mitAsk='';mitRender();}},5000);return;}
  mitAsk='';t.disabled=true;var y=(MIT||[]).find(function(m){return m.id===id;});
  var r=await C.client.rpc('mappe_zugang_widerrufen',{p_sid:C.konvoi.id,p_tok:C.tok,p_plan:C.plan||'',p_id:id});
  if(r.error){toast('Widerrufen hat nicht geklappt: '+(r.error.message||''));t.disabled=false;return;}
  toast('Zugang von '+(y?y.n:'der Person')+' widerrufen. Sie kann ab sofort nichts mehr sehen oder ändern.');drawMit();return;}
 if(t.hasAttribute('data-mold')){if(mitAsk!=='old'){mitAsk='old';mitRender();setTimeout(function(){if(mitAsk==='old'){mitAsk='';mitRender();}},5000);return;}
  mitAsk='';var r2=await C.client.rpc('mappe_zugang_pflicht',{p_sid:C.konvoi.id,p_tok:C.tok,p_owner:C.ownerSecret,p_an:true});
  if(r2.error){toast('Sperren hat nicht geklappt: '+(r2.error.message||''));return;}toast('Alte gemeinsame Links sind gesperrt. Ab jetzt gelten nur noch persönliche Links.');drawMit();}});
var _setTab=setTab;setTab=function(t){if(document.body.classList.contains('helfer')&&t==='abrechnung')t='paeckchen';return _setTab.apply(this,[t].concat([].slice.call(arguments,1)));};
var _barUpdate=barUpdate;barUpdate=function(){_barUpdate.apply(this,arguments);try{if(APP.pid==='einst')drawMit();else{var c=$('mitcard');if(c)c.hidden=!(C.konvoi&&C.role==='planer');}}catch(e){}};

/* ===== App-Erlebnis: Übersichten, Bewegung, Haptik, Ziehen zum Aktualisieren ===== */
IC.plus='M12 5v14M5 12h14';
function uxRing(p,sz,lbl,sub){p=Math.max(0,Math.min(1,p||0));var r=(sz-10)/2,c=2*Math.PI*r;
 return '<span class="ring" style="width:'+sz+'px;height:'+sz+'px"><svg viewBox="0 0 '+sz+' '+sz+'" aria-hidden="true"><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" class="rbg"/><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" class="rfg" stroke-dasharray="'+(c*p).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 '+sz/2+' '+sz/2+')"/></svg><span class="rtx"><b>'+lbl+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span></span>';}
function uxN(v){return Math.round(v||0).toLocaleString('de-DE');}
function uxCountdown(){if(!S.date)return {t:'Abfahrt noch offen',c:'mute'};var st=new Date(S.date+'T'+(S.time||'00:00')),now=Date.now(),ms=st-now;
 if(ms>0){var m=Math.round(ms/60000);if(m<60)return {t:'Abfahrt in '+m+' Min',c:'hot'};var h=Math.round(m/60);if(h<24)return {t:'Abfahrt in '+h+' Std',c:'hot'};var d=Math.ceil(ms/86400000);return {t:'Abfahrt in '+d+' Tagen',c:d<=7?'hot':''};}
 var day=Math.floor(-ms/86400000)+1,end=S.rueck&&S.rueck.date?new Date(S.rueck.date+'T23:59'):new Date(st.getTime()+12*86400000);
 return now<end?{t:'Unterwegs · Tag '+day,c:'live'}:{t:'Tour abgeschlossen',c:'mute'};}
function uxReady(){var km=(S.legKm||[]).reduce(function(a,b){return a+(+b||0);},0),d=brStatData();
 var L=[['Region und Tour',!!(S.region&&S.tour),'konvoi'],['Abfahrt',!!(S.date&&S.time),'konvoi'],['Start und Ziel',!!(S.start.name&&S.ziel.name),'strecke'],['Route berechnet',km>0,'strecke'],
  ['Rückfahrt',!!(rueckOn()&&S.rueck.date),'strecke'],['Fahrzeuge',fzRows().length>0,'fahrzeuge'],['Ansprechpartner',(S.kontakte||[]).some(function(k){return k.name&&k.tel&&k.tel!=='112';}),'kontakte'],
  ['Übernachtungen',(S.unterkuenfte||[]).length>0,'unterkunft'],['Ladeliste',d.ld>0,'ladeliste'],['Infoseiten',(S.infos||[]).length>0,'infos']];
 return {all:L,done:L.filter(function(x){return x[1];}).length};}
function dashHero(){
 var title=[S.region,S.tour].filter(Boolean).join(' · ')||'Neue Tour';
 var date=[S.date?dde(S.date):'',S.time?S.time+' Uhr':''].filter(Boolean).join(' · ');
 return '<div class="dcard dhero"><h2 class="dtitle">'+esc(title)+'</h2><div class="planDate">'+esc(date||'Abfahrt noch offen')+'</div>'
 +'<div class="dact"><button type="button" class="dbtn pri" data-open="vorschau">'+ico('book')+'Roadbook</button><button type="button" class="dbtn" data-open="pdf">'+ico('pdf')+'Export</button><button type="button" class="dbtn" data-open="fahrer">'+ico('steer')+'Fahren</button></div></div>';
}
function dashPlan(){
 var hero=dashHero();
 if(document.body.classList.contains('helfer'))return hero;
 var list=stepList(),required=list.filter(x=>!x.d&&!x.opt).length,optional=list.filter(x=>!x.d&&x.opt).length;
 var label=required?plural(required,'Pflichtschritt','Pflichtschritte')+' offen':'Planung abgeschlossen';
 var count=(list.length-required-optional)+' / '+list.length;
 var key=required?'pending':'complete';
 var expanded=planFold[key]??!!required;
 return hero+'<details class="planSteps" data-mode="'+key+'"'+(expanded?' open':'')+'><summary><span>'+label+(optional?'<small>'+optional+' optional offen</small>':'')+'</span><b>'+count+'</b></summary>'+stepsHtml()+'</details>'+tollNotice();
}
var planFold={};
document.addEventListener('toggle',function(e){
 var d=e.target;if(!d.matches?.('.planSteps')||!d.isConnected)return;
 planFold[d.dataset.mode]=d.open;
 if(d.open)requestAnimationFrame(stcInit);
},true);
function tollNotice(){
 var classes=mautCls(),missing=0,steps=0;
 mautL().forEach(function(k){
  var m=mautOf(k),states=classes.map(c=>mautSt(m[c[0]])[2]);
  if(states.includes('o'))missing++;
  if(states.includes('a'))steps++;
 });
 var hints=[];
 if(missing)hints.push(plural(missing,'Land','Länder')+' offen');
 if(steps)hints.push(plural(steps,'Land','Länder')+' mit Fahrauftrag');
 return hints.length?'<button type="button" class="planToll" data-dgo="fahrzeuge">Maut · '+hints.join(' · ')+' ›</button>':'';
}
function dashPk(){var d=brStatData(),ld=d.ld,ab=d.ab,bord=Math.max(0,ld-ab),hf=document.body.classList.contains('helfer');
 if(!ld&&!ab)return '<div class="dcard dempty"><span class="dei">'+ico('gift')+'</span><b>Noch keine Päckchen geladen</b><p class="small mute">'+(hf?'Sobald die Tourleitung die Ladeliste einliest, siehst du hier, was an Bord ist.':'Lies die Ladeliste ein (Foto, PDF oder Excel), dann zeigt die App hier, was verteilt ist und was noch an Bord.')+'</p>'
  +'<div class="dact">'+(hf?'':'<button type="button" class="dbtn pri" data-dgo="ladeliste">'+ico('list')+'Ladeliste einlesen</button>')+'<button type="button" class="dbtn'+(hf?' pri':'')+'" data-dgo="abgaben" data-dadd="addabg">'+ico('gift')+'Abgabe erfassen</button></div></div>';
 return '<div class="dcard dpk">'+uxRing(ld?ab/ld:0,112,uxN(ab),ld?'von '+uxN(ld)+' verteilt':'verteilt')+'<div class="dstats"><div><b>'+uxN(ld)+'</b><span>geladen</span></div><div><b>'+uxN(ab)+'</b><span>verteilt</span></div><div class="'+(bord?'hot':'')+'"><b>'+uxN(bord)+'</b><span>an Bord</span></div></div></div>'
  +'<div class="dcard dages">'+(function(){var mx=Math.max.apply(null,d.age.map(function(g){return g.t;}))||1;return d.age.map(function(g){var p=g.ld?g.t/g.ld:g.t/mx;return '<div class="dage"><span class="dal">'+esc(g.l)+'<small>'+esc(g.r)+'</small></span><span class="dbar"><i style="width:'+(p*100).toFixed(1)+'%"></i></span><span class="dan">'+uxN(g.t)+(g.ld?' / '+uxN(g.ld):'')+'</span></div>';}).join('');})()+'</div>'
  +'<div class="dact solo"><button type="button" class="dbtn pri big" data-dgo="abgaben" data-dadd="addabg">'+ico('gift')+'Abgabe erfassen</button></div>';}
function dashAb(){var k=kuData(),B=beitrSum(abBList()),n=B.n||0;
 return '<div class="dcard dab"><div class="dabtop"><span class="dlbl">Ausgaben bisher</span><b class="dbig">'+kuEur(k.tot)+'</b><span class="dmeta">'+(k.n?k.n+(k.n===1?' Position':' Positionen')+(k.km?' · '+kuEur(k.tot/k.km)+' je km':''):'Noch nichts erfasst')+'</span></div>'
  +'<div class="dact"><button type="button" class="dbtn pri" data-dgo="auslagen" data-dadd="ab-add">'+ico('plus')+'Ausgabe</button><button type="button" class="dbtn" data-dgo="tank">'+ico('fuel')+'Tanken</button></div></div>'
  +'<div class="dcard dready">'+uxRing(n?B.paid/n:0,76,n?B.paid+'/'+n:'–','bezahlt')+'<div class="drt"><b>Mitfahrerbeiträge</b><p class="small mute">'+(n?kuEur(B.sum)+' eingegangen'+(B.open?' · '+kuEur(B.open)+' offen':''):'Noch niemand eingetragen')+'</p><button type="button" class="dchip" data-dgo="beitraege" data-bquick>Zahlung erfassen</button></div></div>';}
var DASHF=false,DASH={planung:dashPlan,paeckchen:dashPk,abrechnung:dashAb},DASHC={};
function dashRefresh(){Object.keys(DASH).forEach(function(t){var sec=$('v-'+t);if(!sec)return;var el=$('dash-'+t);
 if(!el){var tl=sec.querySelector('.tiles');if(!tl)return;el=document.createElement('div');el.className='dash';el.id='dash-'+t;sec.insertBefore(el,tl);
  el.addEventListener('click',function(e){var b=e.target.closest('[data-dgo],[data-open]');if(!b)return;uxTap();openPanel(b.dataset.dgo||b.dataset.open,true);if(b.hasAttribute('data-bquick')&&APP.pid==='beitraege')bOpenPayment();var a=b.dataset.dadd,dest=b.dataset.dgo||b.dataset.open;if(a)setTimeout(function(){var x=$(a);if(APP.pid===dest&&x&&x.closest('.panel.act')===itemOf(dest)?.it.el)x.click();},60);});}
 if(sec.hidden&&DASHC[t])return;if(!DASHF&&!sec.classList.contains('inpanel')&&el.contains(document.activeElement)&&document.activeElement!==document.body)return;var h='';try{h=DASH[t]();}catch(e){h='';}if(DASHC[t]!==h){DASHC[t]=h;el.innerHTML=h;}});}
var _tilesRefresh=tilesRefresh;tilesRefresh=function(){_tilesRefresh.apply(this,arguments);try{dashRefresh();}catch(e){}};
/* Haptik (Android; iOS-Browser ignorieren es) */
function uxTap(){try{if(navigator.vibrate)navigator.vibrate(8);}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.tile,.primary,.stadd,.dbtn,#tabbar [data-tab],.seg button');if(b)uxTap();},true);
/* Bewegung beim Wechseln von Bereich und Seite */
var _setTab2=setTab;setTab=function(t){var r=_setTab2.apply(this,arguments);var sec=$('v-'+(document.body.classList.contains('helfer')&&t==='abrechnung'?'paeckchen':t));if(sec){sec.classList.remove('tabin');void sec.offsetWidth;sec.classList.add('tabin');}try{dashRefresh();}catch(e){}return r;};
/* Ziehen zum Aktualisieren */
(function(){var y0=null,dy=0,on=false,ind=document.createElement('div');ind.id='ptr';ind.innerHTML='<span class="ptrs"></span>';document.body.appendChild(ind);
 function set(v){ind.style.transform='translate(-50%,'+(Math.min(v,90)-50)+'px)';ind.style.opacity=Math.min(1,v/70);ind.classList.toggle('go',v>=70);ind.querySelector('.ptrs').style.transform='rotate('+(v*4)+'deg)';}
 SCR.addEventListener('touchstart',function(e){if(SCR.scrollTop<=0&&e.touches.length===1&&!document.querySelector('.modal:not([hidden])')){y0=e.touches[0].clientY;dy=0;on=true;ind.classList.remove('spin');}else on=false;},{passive:true});
 SCR.addEventListener('touchmove',function(e){if(!on||y0==null)return;dy=(e.touches[0].clientY-y0)*0.5;if(SCR.scrollTop>0||dy<=0){set(0);return;}set(dy);},{passive:true});
 SCR.addEventListener('touchend',async function(){if(!on)return;on=false;if(dy>=70){uxTap();ind.classList.add('spin');set(70);
   try{if(C.konvoi&&typeof resync==='function')await resync();}catch(e){}tilesRefresh();if(APP.pid)try{openPanel(APP.pid,false);}catch(e){}
   setTimeout(function(){ind.classList.remove('spin');set(0);toast(C.konvoi?'Auf dem neuesten Stand.':'Aktualisiert.');},400);}else set(0);y0=null;dy=0;});})();

/* ===== Fahrerplan: wer fährt welche Etappe, rotierend, mit festen Fahrern und Handänderungen ===== */
IC.swap='M4 8h13l-3-3M20 16H7l3 3';
SECT.fahrerplan=['fplan'];
function fpS(){if(!S.fplan||typeof S.fplan!=='object')S.fplan={};var f=S.fplan;f.fest=f.fest||{};f.locks=f.locks||{};f.pool=f.pool||{};return f;}
function fpCrew(x){var o=x.o,L=[];[o.leiter].concat(splitNames(o.crew)).forEach(function(n){n=String(n||'').trim();if(n&&L.indexOf(n)<0)L.push(n);});return L;}
function fpHasMf(){return !!(S.mf&&S.mf.p&&S.mf.p.length);}
function fpLic(n){var p=fzPers(n);if(!p)return null;return String(p.fs||'').toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean);}
/* true = darf fahren, false = passender Führerschein fehlt, null = unbekannt (Person nicht in der Mitfahrerliste) */
function fpCan(n,t){var L=fpLic(n);if(L===null)return null;var p=fzPers(n),k=p?mfKind(p.f):'';
 if(t==='lkw')return L.some(function(c){return /^C1?E?$/.test(c)&&c!=='C1'&&c!=='C1E';})||(!L.length&&k==='lkw');
 if(t==='bus')return L.some(function(c){return /^DE?$/.test(c);})||(!L.length&&k==='bus');
 return L.length>0||k==='lkw'||k==='bus';}
function fpLicTxt(t){return t==='lkw'?'C oder CE':t==='bus'?'D':'B';}
/* Fahrerkreis je Fahrzeug: feste Fahrer, sonst Besatzung mit passendem Führerschein */
function fpPool(x){var f=fpS(),vk=vehKey(x),fest=(f.fest[vk]||[]).filter(Boolean);if(fest.length)return {names:fest,fest:true,no:[],unk:[]};
 var crew=fpCrew(x),others=fpFestAll(vk);crew=crew.filter(function(n){return others.indexOf(mfKey(n))<0;});
 if(!fpHasMf()){var st=(f.pool[vk]||[]).filter(function(n){return crew.indexOf(n)>=0;});return {names:st.length?st:crew,fest:false,no:[],unk:st.length?[]:crew.slice(),stored:!!st.length};}
 var ok=[],no=[],unk=[];crew.forEach(function(n){var c=fpCan(n,x.t);if(c===true)ok.push(n);else if(c===false)no.push(n);else unk.push(n);});
 var names=ok.concat(x.t==='pkw'?unk:[]);return {names:names,fest:false,no:no,unk:unk};}
function fpFestAll(except){var f=fpS(),o=[];Object.keys(f.fest).forEach(function(k){if(k!==except)(f.fest[k]||[]).forEach(function(n){o.push(mfKey(n));});});return o;}
/* Etappen der Hin- und Rückfahrt */
function fpStages(){var out=[],add=function(R,trip){R.etappen.forEach(function(e,j){out.push({key:e.from.s.key+'>'+e.to.s.key,trip:trip,n:j+1,from:stName(e.from.s),to:stName(e.to.s),fromKey:e.from.s.key,km:e.km,min:e.min,dep:e.from.dep});});};
 try{add(sched(),'hin');}catch(e){}try{if(rueckOn())add(withTrip(S.rueck,sched),'rueck');}catch(e){}return out;}
/* Vorschlag: feste Handänderungen bleiben, der Rest rotiert. Wer noch nicht gefahren ist, kommt zuerst dran,
   danach wer die wenigste Fahrzeit hat; nie zweimal hintereinander, wenn es Alternativen gibt. */
function fpCompute(names,stages,locks){var acc={},cnt={},res={},prev=null;names.forEach(function(n){acc[n]=0;cnt[n]=0;});
 stages.forEach(function(s){var l=locks&&locks[s.key];if(l&&l!=='-'&&acc[l]!=null){acc[l]+=s.min;cnt[l]++;}});
 stages.forEach(function(s){var l=locks&&locks[s.key];if(l){res[s.key]=l==='-'?'':l;prev=res[s.key]||prev;return;}if(!names.length){res[s.key]='';return;}
  var ni=stages.indexOf(s)+1,nxt=ni<stages.length&&locks&&locks[stages[ni].key]&&locks[stages[ni].key]!=='-'?locks[stages[ni].key]:null;
  var cand=names.filter(function(n){return names.length<2||(n!==prev&&(names.length<3||n!==nxt));});if(!cand.length)cand=names.slice();
  var left=stages.slice(stages.indexOf(s)).filter(function(z){return !(locks&&locks[z.key]);}).length,zero=names.filter(function(n){return cnt[n]===0;});
  if(zero.length&&zero.length>=left){var cz=cand.filter(function(n){return cnt[n]===0;});if(cz.length)cand=cz;}
  cand.sort(function(a,b){return (cnt[a]===0?0:1)-(cnt[b]===0?0:1)||acc[a]-acc[b]||names.indexOf(a)-names.indexOf(b);});
  var pick=cand[0];res[s.key]=pick;acc[pick]+=s.min;cnt[pick]++;prev=pick;});
 return {map:res,acc:acc,cnt:cnt};}
function fpPlan(){var f=fpS(),st=fpStages(),out={stages:st,veh:[]};
 fzRows().filter(filledFz).forEach(function(x){var vk=vehKey(x),P=fpPool(x),L=f.locks[vk]||{};Object.keys(L).forEach(function(k){if(L[k]!=='-'&&P.names.indexOf(L[k])<0)delete L[k];});
  var c=fpCompute(P.names,st,L);out.veh.push({x:x,vk:vk,pool:P,plan:c.map,acc:c.acc,cnt:c.cnt,locks:L});});
 return out;}
/* auf Geräten mit Mitfahrerliste den geprüften Fahrerkreis für alle anderen mitspeichern */
function fpStorePools(PL){if(!fpHasMf()||(C.konvoi&&C.role==='helfer'))return;var f=fpS(),ch=false;PL.veh.forEach(function(v){if(v.pool.fest)return;var s=JSON.stringify(v.pool.names);if(JSON.stringify(f.pool[v.vk]||[])!==s){f.pool[v.vk]=v.pool.names.slice();ch=true;}});if(ch)touch('fahrerplan');}
function fpVehName(x){return (x.o.ruf||x.lab)+(x.o.kz?' ('+String(x.o.kz).split(' + ')[0]+')':'');}
function fpFrom(key){var PL=fpPlanCached(),r=[];PL.veh.forEach(function(v){PL.stages.forEach(function(s){if(s.fromKey===key&&v.plan[s.key])r.push((v.x.o.ruf||v.x.lab)+': '+v.plan[s.key]);});});return r;}
var FPC=null,FPT=0;function fpPlanCached(){if(!FPC||Date.now()-FPT>1500){FPC=fpPlan();FPT=Date.now();}return FPC;}
function fpBadge(key){var r=[];try{r=fpFrom(key);}catch(e){}return r.length?'<span class="fpbadge">'+i2('wheel')+'<span><b>Am Steuer ab hier:</b> '+esc(r.join(' · '))+'</span></span>':'';}
I2.wheel=IC.steer;
var fpOpenV={};
function fpDraw(){var host=$('fpbody');if(!host)return;FPC=null;var PL=fpPlan();fpStorePools(PL);FPC=PL;FPT=Date.now();var st=PL.stages,ro=!!(C.konvoi&&C.role==='helfer');
 if(!PL.veh.length){host.innerHTML='<div class="fpempty"><p>Noch keine Fahrzeuge mit Besatzung. Trage unter „Fahrzeuge“ ein, wer in welchem Fahrzeug sitzt. Dann schlägt die App hier vor, wer welche Etappe fährt.</p><button type="button" class="primary" data-fpgo="fahrzeuge">Zu den Fahrzeugen</button></div>';return;}
 if(!st.length){host.innerHTML='<div class="fpempty"><p>Noch keine Etappen. Lege unter „Strecke und Stopps“ Start, Pausen und Ziel fest. Jede Pause ist ein möglicher Fahrerwechsel.</p><button type="button" class="primary" data-fpgo="strecke">Zur Strecke</button></div>';return;}
 var miss=[],h='',GW=[],gw=function(t){if(GW.indexOf(t)<0)GW.push(t);};
 PL.veh.forEach(function(v){var x=v.x,P=v.pool,open=fpOpenV[v.vk]!==false,nLock=Object.keys(v.locks).length;
  P.names.forEach(function(n){if(!v.cnt[n])miss.push(n+' ('+(x.o.ruf||x.lab)+')');});
  var warn=[];if(!P.names.length)warn.push(x.t==='pkw'?'Niemand in diesem Fahrzeug hat einen Führerschein eingetragen.':'Niemand in diesem Fahrzeug hat Führerschein '+fpLicTxt(x.t)+'.');
  if(P.fest){var nf=fpCrew(x).filter(function(n){return P.names.indexOf(n)<0;});if(nf.length)warn.push('Fahren dieses Fahrzeug nicht (feste Fahrer): '+nf.join(', ')+'.');}
  if(P.no.length)warn.push('Ohne passenden Führerschein ('+fpLicTxt(x.t)+'): '+P.no.join(', ')+'.');
  if(P.unk.length&&!fpHasMf())gw('Führerscheine sind nicht prüfbar, weil die Mitfahrerliste auf diesem Gerät fehlt.');
  else if(P.unk.length)warn.push((x.t==='pkw'?'Nicht in der Mitfahrerliste, als Fahrer angenommen: ':'Nicht in der Mitfahrerliste, deshalb nicht eingeplant: ')+P.unk.join(', ')+'.');
  if(x.t!=='pkw')st.forEach(function(s){if(s.min>270&&v.plan[s.key])gw('Etappe '+(s.trip==='rueck'?'R':'H')+s.n+' dauert '+hm(s.min)+'. Lkw und Bus: nach 4,5 Std Lenkzeit 45 Min Pause einplanen.');});
  var opts=function(cur){return '<option value="">– offen –</option>'+P.names.map(function(n){return '<option'+(n===cur?' selected':'')+'>'+esc(n)+'</option>';}).join('');};
  var grp=function(trip,ttl){var S2=st.filter(function(s){return s.trip===trip;});if(!S2.length)return '';return '<h4 class="fph">'+ttl+'</h4>'+S2.map(function(s){var d=v.plan[s.key]||'',lk=v.locks[s.key]!=null;
   return '<div class="fps'+(lk?' lk':'')+(d?'':' open')+'"><span class="fpn">'+(trip==='rueck'?'R':'H')+s.n+'</span><span class="fpr"><b>'+esc(s.from)+' → '+esc(s.to)+'</b><small>'+esc(stamp(s.dep))+' · '+kmf(s.km)+' · '+hm(s.min)+'</small></span>'
    +'<span class="fpd"><select data-fpsel="'+esc(v.vk)+'" data-st="'+esc(s.key)+'" aria-label="Fahrer Etappe '+s.n+'"'+(ro?' disabled':'')+'>'+opts(d)+'</select>'+(lk&&!ro?'<button type="button" class="fpun" data-fpun="'+esc(v.vk)+'" data-st="'+esc(s.key)+'" title="Wieder automatisch" aria-label="Wieder automatisch">'+i2('pin')+'</button>':'')+'</span></div>';}).join('');};
  var fest=(fpS().fest[v.vk]||[]),pickable=fzTourPeople().map(function(p){return p.n;}).concat(fpCrew(x)).filter(function(n,i,a){return a.indexOf(n)===i&&fest.indexOf(n)<0;});
  h+='<section class="fpv" data-fpv="'+esc(v.vk)+'"><button type="button" class="fpvh" data-fptog="'+esc(v.vk)+'" aria-expanded="'+open+'"><span class="fpvi t-'+x.t+'">'+ico(x.t==='lkw'?'truck':x.t==='bus'?'users':'route')+'</span><span class="fpvt"><b>'+esc(fpVehName(x))+'</b><small>'+(P.fest?'Feste Fahrer':'Rotierend')+' · '+plural(P.names.length,'Fahrer','Fahrer')+(nLock?' · '+nLock+' von Hand':'')+'</small></span>'+ico('chev')+'</button>'
   +'<div class="fpvb"'+(open?'':' hidden')+'><div class="fpchips">'+P.names.map(function(n){return '<span class="fpchip"><b>'+esc(n)+'</b>'+(v.cnt[n]?plural(v.cnt[n],'Etappe','Etappen')+' · '+hm(v.acc[n]):'<i>keine Etappe</i>')+'</span>';}).join('')+'</div>'
   +(ro?'':'<details class="fpfest"'+(fest.length?' open':'')+'><summary>'+(fest.length?'Feste Fahrer: '+esc(fest.join(', ')):'Feste Fahrer festlegen')+'</summary><p class="small mute">Feste Fahrer fahren nur dieses Fahrzeug, sonst fährt es niemand aus dem Team. Sie werden auch bei keinem anderen Fahrzeug eingeplant.</p><div class="fpchips">'+fest.map(function(n){return '<span class="fpchip on">'+esc(n)+'<button type="button" data-fpfdel="'+esc(v.vk)+'" data-n="'+esc(n)+'" aria-label="'+esc(n)+' entfernen">✕</button></span>';}).join('')+'</div>'
    +'<div class="fpadd"><select data-fpfadd="'+esc(v.vk)+'" aria-label="Festen Fahrer hinzufügen"><option value="">+ Person wählen</option>'+pickable.map(function(n){var c=fpCan(n,x.t);return '<option>'+esc(n)+(c===false?' (ohne '+fpLicTxt(x.t)+')':'')+'</option>';}).join('')+'<option value="__own">Anderer Name …</option></select></div></details>')
   +(warn.length?'<ul class="fpwarn">'+warn.map(function(w){return '<li>'+esc(w)+'</li>';}).join('')+'</ul>':'')
   +grp('hin','Hinfahrt')+grp('rueck','Rückfahrt')+'</div></section>';});
 var top='<div class="fptop'+(miss.length?' bad':'')+'">'+(miss.length?'<b>Noch nicht alle fahren:</b> '+esc(miss.join(', '))+'. Es gibt weniger Etappen als Fahrer. Weitere Pausen in der Strecke ergeben mehr Wechsel.':'<b>Jede Person mit Führerschein fährt mindestens eine Etappe.</b>')+'</div>'
  +(GW.length?'<ul class="fpwarn fpgw">'+GW.map(function(w){return '<li>'+esc(w)+'</li>';}).join('')+'</ul>':'')+(ro?'':'<div class="fpbar"><button type="button" class="mini" data-fpreset>Alle Änderungen von Hand verwerfen</button></div>');
 host.innerHTML=top+h;}
function fpSet(vk,key,val){var f=fpS();(f.locks[vk]=f.locks[vk]||{})[key]=val===''?'-':val;touch('fahrerplan');fpDraw();renderRoadbookSoon();}
$('fpbody').addEventListener('change',function(e){var t=e.target;
 if(t.dataset.fpsel){uxTap();fpSet(t.dataset.fpsel,t.dataset.st,t.value);toast('Geändert. Die übrigen Etappen wurden neu verteilt.');return;}
 if(t.dataset.fpfadd){var vk=t.dataset.fpfadd,v=t.value;if(!v)return;if(v==='__own'){var inp=document.createElement('input');inp.placeholder='Name';inp.className='fpown';t.replaceWith(inp);inp.focus();var done=false,commit=function(){if(done)return;done=true;var n=inp.value.trim();if(n)fpFestAdd(vk,n);else fpDraw();};inp.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();commit();}});inp.addEventListener('blur',commit);return;}
  fpFestAdd(vk,v);}});
function fpFestAdd(vk,n){var f=fpS(),L=f.fest[vk]=f.fest[vk]||[];if(L.indexOf(n)<0)L.push(n);Object.keys(f.fest).forEach(function(k){if(k!==vk)f.fest[k]=(f.fest[k]||[]).filter(function(m){return mfKey(m)!==mfKey(n);});});touch('fahrerplan');fpDraw();renderRoadbookSoon();}
$('fpbody').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;var f=fpS();
 if(t.dataset.fpgo){openPanel(t.dataset.fpgo,true);return;}
 if(t.dataset.fptog){var vk=t.dataset.fptog;fpOpenV[vk]=t.getAttribute('aria-expanded')!=='true';fpDraw();return;}
 if(t.dataset.fpun){var L=f.locks[t.dataset.fpun]||{};delete L[t.dataset.st];touch('fahrerplan');fpDraw();renderRoadbookSoon();return;}
 if(t.dataset.fpfdel){var vk2=t.dataset.fpfdel;f.fest[vk2]=(f.fest[vk2]||[]).filter(function(n){return n!==t.dataset.n;});if(!f.fest[vk2].length)delete f.fest[vk2];touch('fahrerplan');fpDraw();renderRoadbookSoon();return;}
 if(t.hasAttribute('data-fpreset')){if(t.dataset.ask!=='1'){t.dataset.ask='1';t.textContent='Wirklich alle Handänderungen verwerfen?';setTimeout(function(){if(t.isConnected){t.dataset.ask='';t.textContent='Alle Änderungen von Hand verwerfen';}},4000);return;}
  f.locks={};touch('fahrerplan');fpDraw();renderRoadbookSoon();toast('Neuer Vorschlag erstellt.');}});
/* PDF-Tabelle */
function fpPdfRows(){var PL=fpPlan(),rows=[];PL.stages.forEach(function(s){var d=PL.veh.map(function(v){return v.plan[s.key]?(v.x.o.ruf||v.x.lab)+': '+v.plan[s.key]:'';}).filter(Boolean);if(d.length)rows.push({e:(s.trip==='rueck'?'R':'H')+s.n,w:s.from+' > '+s.to,t:stamp(s.dep),d:d.join(', ')});});return rows;}

/* ===== Geführte Planung: Schritt für Schritt ===== */
function stepList(){var km=(S.legKm||[]).reduce(function(a,b){return a+(+b||0);},0),rk=S.rueck||{},rkm=(rk.legKm||[]).reduce(function(a,b){return a+(+b||0);},0),fz=fzRows().filter(filledFz),PL=null;try{PL=fpPlanCached();}catch(e){}
 var fpOk=!!(PL&&PL.veh.length&&PL.stages.length&&!PL.veh.some(function(v){return PL.stages.some(function(s){return !v.plan[s.key];});}));
 var nP=fzTourPeople().length,nU=uList().length,nI=(S.infos||[]).length,nK=(S.kontakte||[]).filter(function(k){return k.name&&k.tel&&k.tel!=='112';}).length;
 return [
  {k:'tour',t:'Land und Tour wählen',d:!!(S.region&&S.tour),s:[S.region,S.tour].filter(Boolean).join(' · '),p:'konvoi',h:'Damit weiß die App, wohin es geht, und setzt passende Ansprechpartner, Sprachhilfe und Länderinfos.',inl:'tour'},
  {k:'abf',t:'Abfahrt festlegen',d:!!(S.date&&S.time),s:S.date?'Hin '+dde(S.date)+(S.time?', '+S.time:'')+(rk.date?' · Rück '+dde(rk.date)+(rk.time?', '+rk.time:''):''):'',p:'konvoi',h:'Datum und Uhrzeit der Hinfahrt, die Rückfahrt bei Bedarf gleich mit. Daraus rechnet die App alle Ankunftszeiten und den Fahrerplan.',inl:'abf'},
  {k:'str',t:'Strecke und Pausen planen',d:!!(S.start.name&&S.ziel.name&&km>0),s:km>0?kmf(km)+(S.vias.length?' · '+plural(S.vias.length,'Halt','Halte'):''):'',p:'strecke',h:'Start und Ziel eingeben, Pausen und Tankstopps einfügen und „Route berechnen“ tippen. Jede Pause ist ein Fahrerwechsel.',btn:'Strecke planen'},
  {k:'rk',t:'Rückfahrt planen',d:!!(rueckOn()&&rkm>0),s:rkm>0?kmf(rkm):'',p:'strecke',h:'In „Strecke und Stopps“ oben auf „Rückfahrt“ wechseln. Start und Ziel sind schon vertauscht vorbereitet.',btn:'Rückfahrt planen',opt:1},
  {k:'mf',t:'Mitfahrerliste einlesen',d:nP>0,s:nP?plural(nP,'Person','Personen'):'',p:'mfl',h:'Die CSV-Datei der Anmeldeseite einlesen. Dann kennt die App Namen, Funktionen und Führerscheine. Die Liste bleibt nur auf diesem Gerät.',btn:'Liste einlesen',opt:1},
  {k:'fz',t:'Fahrzeuge und Besatzung',d:fz.length>0,s:fz.length?plural(fz.length,'Fahrzeug','Fahrzeuge'):'',p:'fahrzeuge',h:'Anzahl der Pkw, Lkw und Busse eintragen und festlegen, wer in welchem Fahrzeug sitzt.',btn:'Fahrzeuge eintragen'},
  {k:'fp',t:'Fahrerplan prüfen',d:fpOk,s:fpOk&&PL?plural(PL.stages.length,'Etappe','Etappen')+' verteilt':'',p:'fahrplan',h:'Die App schlägt vor, wer welche Etappe fährt. Prüfen, bei Bedarf von Hand ändern oder feste Fahrer festlegen.',btn:'Fahrerplan öffnen'},
  {k:'u',t:'Übernachtungen eintragen',d:nU>0,s:nU?plural(nU,'Unterkunft','Unterkünfte'):'',p:'unterkunft',h:'Hotels mit Adresse und Zimmerbelegung. Erscheinen im Roadbook und in der Karte.',btn:'Übernachtungen eintragen',opt:1},
  {k:'k',t:'Ansprechpartner und Infos',d:nK>0&&nI>0,s:[nK?plural(nK,'Kontakt','Kontakte'):'',nI?plural(nI,'Infoseite','Infoseiten'):''].filter(Boolean).join(' · '),p:nK?'infos':'kontakte',h:'Kontakte prüfen und mit „Vorlagen einfügen“ die Infoseiten für das Team übernehmen.',btn:nK?'Infoseiten öffnen':'Ansprechpartner öffnen'}];}
function stepsHtml(){var L=stepList(),req=L.filter(function(x){return !x.opt;}),done=L.filter(function(x){return x.d;}).length,nreq=req.find(function(x){return !x.d;}),nxt=nreq||L.find(function(x){return !x.d;});
 if(!nreq){var open=L.filter(function(x){return !x.d;});return '<div class="dcard dsteps dmini"><div class="dsh"><b>Planung fertig</b><span>'+done+' von '+L.length+' erledigt</span></div><div class="dprog"><i style="width:'+(done/L.length*100).toFixed(1)+'%"></i></div>'+(open.length?'<p class="small mute" style="margin:8px 0 0">Optional noch offen: '+open.map(function(x){return '<button type="button" class="linkbtn" data-dgo="'+x.p+'">'+esc(x.t)+'</button>';}).join(', ')+'</p>':'')+'</div>';}
 var h='<div class="dcard dsteps"><div class="dsh"><b>'+(nxt?'Deine Planung':'Planung fertig')+'</b><span>'+done+' von '+L.length+' erledigt</span></div><div class="dprog"><i style="width:'+(done/L.length*100).toFixed(1)+'%"></i></div><ol class="dsl">';
 L.forEach(function(x,i){var cur=x===nxt,cls=x.d?'done':cur?'next':'open';
  h+='<li class="dst '+cls+'"'+(cur?' aria-current="step"':'')+'><span class="dsn">'+(x.d?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':(i+1))+'</span><div class="dsc">'
   +'<button type="button" class="dstt" data-dgo="'+x.p+'"><b>'+esc(x.t)+'</b>'+(x.opt&&!x.d?'<small class="dopt">optional</small>':'')+(x.d&&x.s?'<small>'+esc(x.s)+'</small>':'')+'</button>';
  if(cur){h+='<p class="dsh2">'+esc(x.h)+'</p>';
   if(x.inl==='tour')h+=stepTour();else if(x.inl==='abf')h+=stepAbf();else h+='<button type="button" class="dbtn pri dsgo" data-dgo="'+x.p+'">'+esc(x.btn||'Öffnen')+' ›</button>';}
  h+='</div></li>';});
 h+='</ol>'+(nxt?'':'<div class="dact"><button type="button" class="dbtn pri" data-open="vorschau">'+ico('book')+'Roadbook ansehen</button><button type="button" class="dbtn" data-open="pdf">'+ico('pdf')+'Als PDF</button></div>')+'</div>';return h;}
function stepTour(){var R=$('region'),T=$('tour'),ro=R&&R.disabled;
 var ro2=function(sel){return [].map.call(sel.options,function(o){return '<option value="'+esc(o.value)+'"'+(o.selected?' selected':'')+'>'+esc(o.textContent)+'</option>';}).join('');};
 return '<div class="dsin"><label>Land<select data-px="region"'+(ro?' disabled':'')+'>'+ro2(R)+'</select></label><label>Tour<select data-px="tour"'+(T.disabled?' disabled':'')+'>'+ro2(T)+'</select></label></div>';}
function stepAbf(){var rk=S.rueck||{};
 return '<div class="dsin"><label>Abfahrt Hinfahrt<input type="date" data-px="date" value="'+esc(S.date||'')+'"></label><label>Uhrzeit<input type="time" data-px="time" value="'+esc(S.time||'')+'"></label>'
  +'<label>Abfahrt Rückfahrt<input type="date" data-px="kdate2" value="'+esc(rk.date||'')+'"></label><label>Uhrzeit<input type="time" data-px="ktime2" value="'+esc(rk.time||'')+'"></label></div>';}
document.addEventListener('change',function(e){var t=e.target;if(!t.dataset||!t.dataset.px||!t.closest('.dsteps'))return;var r=$(t.dataset.px);if(!r)return;r.value=t.value;r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}));uxTap();var px=t.dataset.px;DASHC.planung='';setTimeout(function(){DASHF=true;try{dashRefresh();}catch(x){}DASHF=false;var n=document.querySelector('.dsteps [data-px="'+px+'"]');if(n&&n.tagName==='INPUT')try{n.focus({preventScroll:true});}catch(x){}},30);});
/* Am Ende jeder Planungsseite: weiter zum nächsten offenen Schritt */
var STEPP={konvoi:1,strecke:1,mfl:1,fahrzeuge:1,fahrplan:1,unterkunft:1,kontakte:1,infos:1};
function stepNext(pid){var it=itemOf(pid);if(!it||!it.it.el||!STEPP[pid])return;var p=it.it.el,old=p.querySelector(':scope > .nextstep');if(old)old.remove();
 var L=stepList(),here=L.filter(function(x){return x.p===pid;}),nx=L.find(function(x){return !x.d&&x.p!==pid&&!x.opt;});if(here.length&&here.some(function(x){return !x.d&&!x.opt;}))return;
 var d=document.createElement('div');d.className='nextstep';
 d.innerHTML=nx?'<span>Nächster Schritt</span><button type="button" class="dbtn pri" data-nx="'+nx.p+'">'+esc(nx.t)+' ›</button>':'<span>Alle Planungsschritte erledigt.</span><button type="button" class="dbtn pri" data-nx="vorschau">Roadbook ansehen ›</button>';
 p.appendChild(d);}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.nextstep [data-nx]');if(!b)return;uxTap();openPanel(b.dataset.nx,true);});
var _xOpen=xOpen;xOpen=function(pid){_xOpen.apply(this,arguments);try{stepNext(pid);}catch(e){}};
document.addEventListener('input',function(e){if(!APP.pid||!STEPP[APP.pid])return;clearTimeout(stepNext.t);stepNext.t=setTimeout(function(){try{stepNext(APP.pid);}catch(x){}},600);},true);

/* ===== PDF-Export: Auswahl der Infoseiten, Hin/Rück, Fahrerplan, Länderinfos, Sprachhilfe ===== */
var PDFO={trip:'both',noInfo:{}};try{var _po=JSON.parse(localStorage.getItem('roadbook-pdfopt')||'null');if(_po)PDFO=Object.assign(PDFO,_po);}catch(e){}
function pdfSave(){try{localStorage.setItem('roadbook-pdfopt',JSON.stringify(PDFO));}catch(e){}}
function pdfOpt(){return {et:$('pdfEt').checked,info:$('pdfInfo').checked,tank:$('pdfTank').checked,notes:$('pdfNotes').checked,fahrer:$('pdfFahrer').checked,fp:$('pdfFp').checked,li:$('pdfLi').checked,sp:$('pdfSp').checked,trip:rueckOn()?PDFO.trip:'both',noInfo:PDFO.noInfo};}
function pdfDrawOpts(){var seg=$('pdfTrip');seg.hidden=!rueckOn();seg.previousElementSibling.hidden=!rueckOn();
 seg.querySelectorAll('[data-pt]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.pt===PDFO.trip));});
 var inf=(S.infos||[]).filter(function(x){return x.titel||x.text;}),box=$('pdfInfoSel'),on=$('pdfInfo').checked;
 box.hidden=!on||!inf.length;box.innerHTML=inf.length?'<div class="pih"><span>Welche Infoseiten?</span><button type="button" class="mini" data-pia="1">Alle</button><button type="button" class="mini" data-pia="0">Keine</button></div>'+inf.map(function(x,i){return '<label class="pii"><input type="checkbox" data-pi="'+esc(x.id)+'"'+(PDFO.noInfo[x.id]?'':' checked')+'><span>'+esc(x.titel||('Infoseite '+(i+1)))+'</span></label>';}).join(''):'';}
$('pdfTrip').addEventListener('click',function(e){var b=e.target.closest('[data-pt]');if(!b)return;PDFO.trip=b.dataset.pt;pdfSave();pdfDrawOpts();});
$('pdfInfoSel').addEventListener('change',function(e){var t=e.target;if(!t.dataset.pi)return;if(t.checked)delete PDFO.noInfo[t.dataset.pi];else PDFO.noInfo[t.dataset.pi]=1;pdfSave();});
$('pdfInfoSel').addEventListener('click',function(e){var b=e.target.closest('[data-pia]');if(!b)return;var all=b.dataset.pia==='1';(S.infos||[]).forEach(function(x){if(all)delete PDFO.noInfo[x.id];else PDFO.noInfo[x.id]=1;});pdfSave();pdfDrawOpts();});
$('pdfInfo').addEventListener('change',pdfDrawOpts);
['pdfEt','pdfInfo','pdfTank','pdfNotes','pdfFahrer','pdfFp','pdfLi','pdfSp'].forEach(function(id){var el=$(id);if(!el)return;if(PDFO['c_'+id]!=null)el.checked=!!PDFO['c_'+id];el.addEventListener('change',function(){PDFO['c_'+id]=el.checked;pdfSave();});});
var _xOpen2=xOpen;xOpen=function(pid){_xOpen2.apply(this,arguments);if(pid==='pdf')try{pdfDrawOpts();}catch(e){}};

/* ===== Abrechnung zweigleisig: eine Tour, das ganze Land oder ausgewählte Touren, aufteilbar nach Tour ===== */
function abScope(){var m=ab.scope||(bTourSel()?'tour':(tourSelL()?'sel':'land'));if(m==='tour'&&!bTourSel())m='land';return m;}
function abMulti(){return abScope()!=='tour';}
function abTours(){var r=regionOf(),L=(TOURS[r]||[]).slice();(S.beitrList||[]).forEach(function(e){var p=(e.s||'').split('|');if(p[0]===r&&p[1]&&L.indexOf(p[1])<0)L.push(p[1]);});ab.rows.forEach(function(x){rTours(x).forEach(function(t){if(L.indexOf(t)<0)L.push(t);});});return L;}
function rTours(r){return Array.isArray(r.tours)?r.tours:(r.tour?[r.tour]:[]);}
function rTourTxt(r){var L=rTours(r);return L.length?L.join(', '):'gemeinsam';}
function abSelTours(){var m=abScope();if(m==='tour')return [S.tour];if(m==='land')return null;var s=(ab.scopeTours||[]).slice();if(!s.length&&bTourSel())s=[S.tour];if(!s.length&&tourSelL())s=tourSelL().slice();return s;}
function abBList(){var r=regionOf();if(!r)return [];var sel=abSelTours();return (S.beitrList||[]).filter(function(e){if(!e.s)return true;var p=e.s.split('|');if(p[0]!==r)return false;if(!sel||!p[1])return true;return sel.indexOf(p[1])>=0;});}
function abScopeTxt(){var r=regionOf();if(!r)return '';var m=abScope();return m==='tour'?r+' – '+S.tour:m==='land'?r+' (alle Touren)':r+': '+(abSelTours().join(', ')||'keine Tour gewählt');}
function abByTour(claimsOnly){var g={},o=[],add=function(t){if(!g[t]){g[t]={t:t,aus:0,beitr:0,n:0,pos:0};o.push(g[t]);}return g[t];};
 (abSelTours()||abTours()).forEach(add);
 ab.rows.forEach(function(r){if(claimsOnly&&paidDirect(r))return;var e=abEur(r);if(e==null)return;var L=rTours(r);if(!L.length)L=[''];L.forEach(function(t){var x=add(t);x.aus+=e/L.length;x.pos++;});});
 if(ab.mfb!==false)abBList().forEach(function(e){if(!e.paid)return;var x=add((e.s||'').split('|')[1]||'');x.beitr+=bAmt(e);x.n++;});
 return o.filter(function(x){return x.aus||x.beitr;}).sort(function(a,b){return (a.t?0:1)-(b.t?0:1)||a.t.localeCompare(b.t,'de');});}
function abScopeHtml(){if(!regionOf())return '';var m=abScope(),r=regionOf(),T=abTours(),sel=abSelTours()||[];
 var h='<div class="abscope"><span class="absl">Abrechnung für</span><div class="seg" role="group" aria-label="Umfang der Abrechnung">'
  +(bTourSel()?'<button type="button" data-absc="tour" aria-pressed="'+(m==='tour')+'">Tour '+esc(S.tour)+'</button>':'')
  +'<button type="button" data-absc="land" aria-pressed="'+(m==='land')+'">Alle Touren '+esc(r)+'</button><button type="button" data-absc="sel" aria-pressed="'+(m==='sel')+'">Auswahl</button></div>';
 if(m==='sel')h+='<div class="abtours">'+T.map(function(t){return '<label class="abtc"><input type="checkbox" data-abt="'+esc(t)+'"'+(sel.indexOf(t)>=0?' checked':'')+'><span>'+esc(tourDisplay(t))+'</span></label>';}).join('')+'</div>';
 h+='<p class="small mute">'+(m==='tour'?'Nur Beiträge dieser Tour. Für eine gesammelte Abrechnung mehrerer Touren „Alle Touren“ oder „Auswahl“ wählen.':'Beiträge aller gewählten Touren kommen in diese Abrechnung. Bei jeder Ausgabe kannst du die Tour angeben, dann zeigt die Abrechnung die Aufteilung je Tour.')+'</p></div>';
 return h;}
function abTourSel(r,b){if(!abMulti()||!regionOf())return '';var T=abTours(),L=rTours(r);return '<div class="abtsel"><span class="abtl">Tour <small>(mehrere möglich, keine = gemeinsam)</small></span><div class="abtours">'+T.map(function(t){return '<label class="abtc"><input type="checkbox" data-rtour="'+esc(t)+'"'+(L.indexOf(t)>=0?' checked':'')+'><span>'+esc(tourDisplay(t))+'</span></label>';}).join('')+'</div></div>';}
$('abr').addEventListener('input',function(e){var t=e.target;if(t.dataset.rtour==null)return;e.stopPropagation();var tr=t.closest('[data-arow]'),r=tr&&ab.rows.find(function(x){return x.id===tr.dataset.arow;});if(!r)return;
 var L=rTours(r).filter(function(x){return x!==t.dataset.rtour;});if(t.checked)L.push(t.dataset.rtour);r.tours=L;delete r.tour;abSave();abSum();
 var sp=document.querySelector('#abr .absplit'),nh=abSplitHtml();if(sp){if(nh)sp.outerHTML=nh;else sp.remove();}else if(nh){var ad=$('ab-add');if(ad){var hi=ad.parentNode.querySelector('details.hint');(hi||ad).insertAdjacentHTML('afterend',nh);}}},true);
function abSplitHtml(){if(!abMulti())return '';var L=abByTour(true);if(!L.length)return '';
 return '<div class="absplit"><h3 class="abh" style="margin-top:0">Aufteilung nach Touren</h3><div class="scroll"><table><thead><tr><th>Tour</th><th>Ausgaben</th><th>Beiträge</th><th>Saldo</th></tr></thead><tbody>'
  +L.map(function(x){return '<tr><td>'+esc(x.t||'gemeinsam')+(x.n?'<small>'+x.n+(x.n===1?' Person':' Personen')+'</small>':'')+'</td><td>'+eurf(x.aus)+'</td><td>'+(x.beitr?eurf(-x.beitr):'–')+'</td><td><b>'+eurf(x.aus-x.beitr)+'</b></td></tr>';}).join('')
  +'</tbody></table></div><p class="small mute">„Gemeinsam“ sind Ausgaben ohne Tour, z. B. Maut oder Diesel für den ganzen Konvoi.</p></div>';}
$('abr').addEventListener('click',function(e){var b=e.target.closest('[data-absc]');if(!b)return;ab.scope=b.dataset.absc;if(ab.scope==='sel'&&!(ab.scopeTours||[]).length&&bTourSel())ab.scopeTours=[S.tour];abSave();drawAbr();},true);
$('abr').addEventListener('change',function(e){var t=e.target;if(!t.dataset.abt)return;e.stopPropagation();var L=ab.scopeTours=(ab.scopeTours||[]).filter(function(x){return x!==t.dataset.abt;});if(t.checked)L.push(t.dataset.abt);abSave();drawAbr();},true);
/* Kostenübersicht: Aufteilung nach Touren */
function kuSplit(){return abMulti()?abByTour():[];}
/* ===== Tankprotokoll: je Tour oder alle Touren eines Landes ===== */
var tkAll=false;
/* alte Schlüssel (pkw0, lkw1 …) der aktuell gewählten Tour zuordnen, damit Touren sich nicht überschreiben */
function tkMigrate(){var pre=tkPre();if(!pre||(C.konvoi&&!canEdit('tank:x')))return;var ch=[];Object.keys(S.tank||{}).forEach(function(k){if(!/^(pkw|lkw|bus)\d+$/.test(k))return;if(!S.tank[pre+k]){S.tank[pre+k]=S.tank[k];ch.push(pre+k);}delete S.tank[k];ch.push(k);});ch.forEach(function(k){touch('tank:'+k);});}
function tkParse(k){var m=/^([^|#]+)\|([^#]*)#(.+)$/.exec(k);return m?{r:m[1],t:m[2],v:m[3]}:{r:'',t:'',v:k};}
function tkScopeHtml(){if(!bTourSel())return '';var r=regionOf();return '<div class="seg tkscope" role="group" aria-label="Umfang"><button type="button" data-tksc="tour" aria-pressed="'+!tkAll+'">Tour '+esc(S.tour)+'</button><button type="button" data-tksc="all" aria-pressed="'+tkAll+'">Alle Touren '+esc(r)+'</button></div>';}
function tkStats(t){var lit=0,cur={};(t.rows||[]).forEach(function(r){if(r.was==='D'||r.was==='B')lit+=num(r.menge);if(num(r.betrag))cur[r.waeh||'EUR']=(cur[r.waeh||'EUR']||0)+num(r.betrag);});var km=num(t.kmE)&&num(t.kmA)?num(t.kmE)-num(t.kmA):0;return {lit:lit,cur:cur,km:km,n:(t.rows||[]).length};}
function tkCurTxt(c){var k=Object.keys(c);return k.length?k.map(function(w){return c[w].toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+w;}).join(' · '):'–';}
function tkRegion(sel){var r=regionOf(),G={};Object.keys(S.tank||{}).forEach(function(k){var p=tkParse(k);if(p.r!==r||!tankHas(S.tank[k]))return;if(sel&&sel.indexOf(p.t)<0)return;(G[p.t]=G[p.t]||[]).push({k:k,p:p,t:S.tank[k]});});return G;}
function tkAllHtml(){var G=tkRegion(null),T=Object.keys(G).sort(function(a,b){return a.localeCompare(b,'de');});
 if(!T.length)return '<p class="mute">In '+esc(regionOf())+' gibt es noch keine Tankeinträge.</p>';
 var tot={lit:0,cur:{},km:0,n:0},add=function(s){tot.lit+=s.lit;tot.km+=s.km;tot.n+=s.n;Object.keys(s.cur).forEach(function(w){tot.cur[w]=(tot.cur[w]||0)+s.cur[w];});};
 var h=T.map(function(t){var L=G[t],ts={lit:0,cur:{},km:0,n:0};
  var rows=L.map(function(x){var s=tkStats(x.t);add(s);ts.lit+=s.lit;ts.km+=s.km;ts.n+=s.n;Object.keys(s.cur).forEach(function(w){ts.cur[w]=(ts.cur[w]||0)+s.cur[w];});
   return '<tr><td>'+esc((x.t.lab||x.p.v)+(x.t.kz?' · '+x.t.kz:''))+'</td><td>'+s.n+'</td><td>'+(Math.round(s.lit*10)/10).toLocaleString('de-DE')+' l</td><td>'+(s.km?s.km.toLocaleString('de-DE')+' km':'–')+'</td><td>'+esc(tkCurTxt(s.cur))+'</td></tr>';}).join('');
  return '<div class="tkallc"><div class="tkallh"><b>'+esc(t||'ohne Tour')+'</b><span>'+(Math.round(ts.lit*10)/10).toLocaleString('de-DE')+' l · '+esc(tkCurTxt(ts.cur))+'</span>'+(t===S.tour?'':'<button type="button" class="mini" data-tkgo="'+esc(t)+'">Bearbeiten</button>')+'</div><div class="scroll"><table><thead><tr><th>Fahrzeug</th><th>Einträge</th><th>Liter</th><th>Strecke</th><th>Summe</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';}).join('');
 return '<div class="sum">'+'<div><b>'+tot.n+'</b><span>Einträge</span></div><div><b>'+(Math.round(tot.lit*10)/10).toLocaleString('de-DE')+' l</b><span>Diesel und Benzin</span></div>'+(tot.km?'<div><b>'+tot.km.toLocaleString('de-DE')+' km</b><span>gefahren</span></div>':'')+Object.keys(tot.cur).map(function(w){return '<div><b>'+tot.cur[w].toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+esc(w)+'</b><span>Summe</span></div>';}).join('')+'</div>'+h
  +'<p class="small mute">Eingetragen wird je Tour. „Bearbeiten“ wechselt in der Planung zu dieser Tour.</p>';}
$('tank').addEventListener('click',function(e){var b=e.target.closest('[data-tksc],[data-tkgo]');if(!b)return;e.stopPropagation();
 if(b.dataset.tksc){tkAll=b.dataset.tksc==='all';drawTank();return;}
 var t=b.dataset.tkgo,sel=$('tour');if(sel&&[].some.call(sel.options,function(o){return o.value===t;})){sel.value=t;sel.dispatchEvent(new Event('change',{bubbles:true}));}tkAll=false;setTimeout(drawTank,50);},true);
/* Liter für die Kostenübersicht im gewählten Umfang */
function tkScopeLit(){var sel=abMulti()?abSelTours():null;if(!abMulti())return null;var G=tkRegion(sel),lit=0;Object.keys(G).forEach(function(t){G[t].forEach(function(x){lit+=tkStats(x.t).lit;});});return lit;}

/* ===== Infoseiten: Auszeichnung, zusammengefasste Vorlagen, PDF-Gestaltung mit Infografiken ===== */
SECT.konvoi.push('infoV');
var INFOS_OLD=INFOS.slice();
INFOS=[
 {titel:'Ablauf der Tour',text:'Was wann erledigt sein muss. Zum Abhaken in der Tourleitung.\n## Vor Abfahrt\n[ ] WhatsApp-Gruppe der Tour eingerichtet\n[ ] Mitfahrer auf die beiden WPK-Gruppen hingewiesen\n[ ] Beitrag von 150 Euro je Mitfahrer eingesammelt\n[ ] Medizinisches Personal der Tour allen bekannt\n## Vor Ort im Zielland\n[ ] Schenkungsurkunden vollständig unterschrieben\n[ ] CMR-Frachtbriefe vollständig unterschrieben\n[ ] Originale in den Fahrzeugmappen gesammelt\n## Nach Rückkehr an die Teamleitung\n[ ] Tour- und Fahrzeugmappen\n[ ] Funkausrüstung, vollständig und sortiert\n[ ] Schneeketten (falls ausgegeben)\n[ ] Go-Boxen inklusive Taschen\n[ ] Tankkarten\n! Lkw-Fahrer schon vor der Tour informieren, was sie nach der Rückkehr abgeben. Belege unterwegs sammeln und in der App unter „Abrechnung“ fotografieren. Die Abrechnung läuft über ein separates Dokument.\n## WhatsApp-Gruppen\n- Eigene Gruppe der Tour: Abstimmung im Team\n- „WPK Mitfahrer-Chat 2026“: Austausch aller Mitfahrer (Beitritt freiwillig)\n- „Ankündigungs-Chat / Infokanal“: Abfahrtszeiten, Treffpunkte, Gruppenfoto, kurzfristige Hinweise (nur ausgewählte Personen schreiben)'},
 {titel:'Packliste',text:'Empfehlung für jede Person.\n[ ] warme Kleidung und Wechselkleidung\n[ ] festes Schuhwerk, Mütze und Schal\n[ ] Arbeitshandschuhe für die Umkartons\n[ ] Warnweste\n[ ] Schlafsack, Reisekissen, Ohrstöpsel\n[ ] Hygieneartikel und Desinfektionsmittel\n[ ] kleine Reiseapotheke\n[ ] Stirn- oder Taschenlampe\n[ ] Powerbank und Ladekabel\n[ ] dicker Edding und Schreibzeug\n[ ] Ausweis, Führerschein, Kreditkarte, Versichertenkarte\n[ ] kleiner Rucksack für Tagestouren'},
 {titel:'Notfall',text:'! 112 – Euronotruf, rund um die Uhr, in allen Ländern der Route\n## Medizinischer Notfall\n1. Zuerst das medizinische Personal der Tour ansprechen.\n2. In akuten Fällen sofort 112 wählen.\n3. Tourleitung informieren.\n- Alle Mitfahrer müssen wissen, wer auf der Tour medizinisches Personal ist.\n## Unfall oder Panne im Konvoi\n1. Sofort per Funk melden.\n2. Ruhig bleiben, Unfallstelle sichern (Warnweste, Warndreieck).\n3. Nicht eigenmächtig handeln, Anweisungen der Konvoiführung beachten.'},
 {titel:'Für Fahrzeugführende',text:'## Die 5 wichtigsten Regeln\n1. Sicherheit geht immer vor Konvoi.\n2. Funk nur für relevante Informationen.\n3. Abstand halten und vorausschauend fahren.\n4. Jeder Fahrer bleibt eigenverantwortlicher Fahrzeugführer.\n5. Respektvoll miteinander umgehen.\n## Funkdisziplin\n- Nur sicherheitsrelevante Informationen, kurz und klar\n- Keine Diskussionen über Funk\n- Funkgerät immer eingeschaltet\n- Notfälle sofort melden\n## Eigenverantwortung und Sicherheit\n- Der Konvoi ist kein Autopilot. Das Führungsfahrzeug gibt Orientierung, ersetzt aber nicht das eigene Denken.\n- Lieber Abstand vergrößern oder korrigieren als riskante Manöver fahren.\n- Müdigkeit und Stress ernst nehmen.\n! Wenn du eine Gefahr erkennst, entscheidest du. Sicherheit geht vor Konvoi.\n## Fahrzeugcheck vor jeder Etappe\n[ ] Licht, Bremsen, Reifen, Spiegel\n[ ] Ladungssicherung\n[ ] Funkgerät\n[ ] Warnweste, Warndreieck\n[ ] Ausreichend Kraftstoff\n[ ] Winterausrüstung (z. B. Schneeketten)\n## Miteinander im Konvoi\n- Respektvoll kommunizieren, Fehler sachlich ansprechen\n- Neue Fahrer unterstützen, keine Schuldzuweisungen\n- Gemeinsam starten, gemeinsam ankommen'},
 {titel:'Unterwegs und an der Grenze',text:'## Verhalten unterwegs\n- Beim Verlassen des Fahrzeugs immer Warnweste tragen.\n- Kinder nur fotografieren, wenn die Einrichtungsleitung zugestimmt hat.\n- Bettlern kein Geld geben.\n- Straßenhunde nicht anfassen und nicht füttern.\n## Grenzen und Maut\n- Wartezeiten an den Grenzen: borderalarm.com/de/kartenansicht\n- Mautboxen (z. B. GO-Box Österreich) vor der Grenze einschalten.\n- Maut, Vignetten und Verkehrsregeln je Land: siehe Länderinfos.'}];

/* Alte, unveränderte Vorlagen durch die zusammengefasste Fassung ersetzen (einmalig, nur mit Planungsrechten) */
function ixMigrate(){if(!S||!Array.isArray(S.infos)||(S.infoV||0)>=2)return false;if(C.konvoi&&C.role!=='planer')return false;
 var old={};INFOS_OLD.forEach(function(x){old[x.titel]=String(x.text).trim();});
 var idx=-1,keep=[],hit=0;S.infos.forEach(function(x){if(old[x.titel]!=null&&String(x.text||'').trim()===old[x.titel]){hit++;if(idx<0)idx=keep.length;}else keep.push(x);});
 if(!S.infos.length)return false;S.infoV=2;
 var add=INFOS.filter(function(t){return !keep.some(function(x){return x.titel===t.titel;});});
 if(!hit){add=add.filter(function(t){return t.titel==='Für Fahrzeugführende';});idx=keep.length;}
 keep.splice.apply(keep,[idx,0].concat(add.map(function(t){return {id:rid(),titel:t.titel,text:t.text};})));
 S.infos=keep;touch('konvoi');return true;}

/* Auszeichnung: ## Abschnitt, - Punkt, [ ] Abhaken, 1. Schritt, ! Hinweis */
function ixParse(txt){var secs=[],cur={h:'',it:[]};secs.push(cur);
 String(txt||'').split(/\r?\n/).forEach(function(l){var t=l.trim(),m;if(!t)return;
  if((m=/^#{1,3}\s*(.+)$/.exec(t))){cur={h:m[1].trim(),it:[]};secs.push(cur);return;}
  if((m=/^\[\s*([xX✓]?)\s*\]\s*(.*)$/.exec(t))){cur.it.push({k:'c',t:m[2],on:!!m[1]});return;}
  if((m=/^(\d{1,2})[.)]\s+(.*)$/.exec(t))){cur.it.push({k:'n',n:+m[1],t:m[2]});return;}
  if((m=/^[-•*–]\s+(.*)$/.exec(t))){cur.it.push({k:'b',t:m[1]});return;}
  if((m=/^!\s*(.*)$/.exec(t))){cur.it.push({k:'!',t:m[1]});return;}
  cur.it.push({k:'p',t:t});});
 return secs.filter(function(s){return s.h||s.it.length;});}
function ixPhase(s){var c=0,o=0;s.it.forEach(function(i){if(i.k==='c')c++;else if(i.k!=='!')o++;});return !!s.h&&c>0&&o===0;}
function ixEmerg(t){var m=/^(\d{3})\b\s*[–—-]?\s*(.*)$/.exec(t||'');return m?{n:m[1],t:m[2]}:null;}
var ICP={shield:'M12 3l8 3v6c0 4.5-3.4 8-8 9c-4.6-1-8-4.5-8-9V6z',shieldok:'M12 3l8 3v6c0 4.5-3.4 8-8 9c-4.6-1-8-4.5-8-9V6zM8.5 12l2.5 2.5l4.5-5',
 radio:'M6 9h12v12H6zM8 9l9-5M9 14h6M9 17h3',truck:'M2 7h11v10H2zM13 10h4l4 4v3h-8zM6 20a2 2 0 1 0 0-4a2 2 0 0 0 0 4M17 20a2 2 0 1 0 0-4a2 2 0 0 0 0 4',
 cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',warn:'M12 3l9.5 17h-19zM12 10v4.5M12 17.5v.01',people:'M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8M3 21v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 1 0 0-6M21 21v-1a5 5 0 0 0-4-4.9',
 chat:'M4 5h16v11H9l-5 4z',flag:'M5 21V4M5 4h11l-2 4l2 4H5',route:'M6 19a2 2 0 1 0 0-4a2 2 0 0 0 0 4M18 9a2 2 0 1 0 0-4a2 2 0 0 0 0 4M6 15V9a4 4 0 0 1 4-4h2M18 9v6a4 4 0 0 1-4 4h-2',
 bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',pin:'M12 21c-3-3-7-7-7-11a7 7 0 0 1 14 0c0 4-4 8-7 11zM12 12.5a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5',
 home:'M3 11l9-7l9 7M5 10v11h14V10M10 21v-5h4v5',info:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 11v6M12 7.5v.01',list:'M9 6h11M9 12h11M9 18h11M4 6v.01M4 12v.01M4 18v.01',
 doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',star:'M12 3l2.8 5.8l6.2.9l-4.5 4.4l1.1 6.2L12 17.3l-5.6 3l1.1-6.2L3 9.7l6.2-.9z',gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8c-2-4-6-4-6-1s4 1 6 1M12 8c2-4 6-4 6-1s-4 1-6 1',camera:'M4 7h4l2-3h4l2 3h4v13H4zM12 17a4 4 0 1 0 0-8a4 4 0 0 0 0 8',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3',chart:'M4 20V10M10 20V4M16 20v-7M2 20h20',phone:'M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
 globe:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18',talk:'M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5 7M11 5c-.8 3.5-3 6.5-7 8M13 21l4-10l4 10M14.5 17.5h5'};
var IXK=[[/regel/i,'shield'],[/funk/i,'radio'],[/eigenverantw|sicherheit/i,'shieldok'],[/fahrzeug|check/i,'truck'],[/medizin|arzt|notfall|112/i,'cross'],[/unfall|panne|gefahr|achtung/i,'warn'],
 [/rückkehr|rückgabe|nach der tour/i,'home'],[/miteinander|team|mitfahrer/i,'people'],[/whatsapp|gruppe|chat/i,'chat'],[/unterwegs|verhalten/i,'route'],[/grenze|maut|zoll/i,'flag'],[/pack/i,'bag'],[/vor ort|zielland/i,'pin'],
 [/rückkehr|rückgabe|nach der tour/i,'home'],[/abfahrt|start/i,'flag'],[/ablauf|wichtig|blick/i,'list'],[/sprach/i,'talk'],[/land|länder/i,'globe']];
function ixIco(t){for(var i=0;i<IXK.length;i++)if(IXK[i][0].test(t||''))return IXK[i][1];return 'info';}
function ixSvg(n){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICP[n]+'"/></svg>';}
function ixHtml(t){var S2=ixParse(t);if(!S2.length)return '<p class="mute small">Noch kein Text.</p>';
 return S2.map(function(s){var h=s.h?'<h5>'+ixSvg(ixIco(s.h))+esc(s.h)+'</h5>':'',ol=s.it.some(function(i){return i.k==='n';});
  return '<div class="ixs'+(ixPhase(s)?' ph':'')+'">'+h+s.it.map(function(i){var e;
   if(i.k==='c')return '<div class="ixc"><span class="ixbox'+(i.on?' on':'')+'"></span>'+esc(i.t)+'</div>';
   if(i.k==='n')return '<div class="ixn"><span>'+i.n+'</span>'+esc(i.t)+'</div>';
   if(i.k==='b')return '<div class="ixb">'+esc(i.t)+'</div>';
   if(i.k==='!')return (e=ixEmerg(i.t))?'<div class="ixem"><b>'+esc(e.n)+'</b><span>'+esc(e.t)+'</span></div>':'<div class="ixco">'+esc(i.t)+'</div>';
   return '<p>'+esc(i.t)+'</p>';}).join('')+'</div>';}).join('');}
infoMeta=function(x){var S2=ixParse(x.text),n=0,f='';S2.forEach(function(s){n+=s.it.length;if(!f)f=s.h||(s.it[0]&&s.it[0].t)||'';});return n||S2.length?(S2.filter(function(s){return s.h;}).length?S2.filter(function(s){return s.h;}).length+' Abschnitte · ':'')+n+(n===1?' Eintrag':' Einträge')+(f?' · '+f.slice(0,60):''):'Noch kein Text';};

/* Editor: Formatleiste und Vorschau */
var IXBAR=[['## ','Abschnitt','list'],['- ','Punkt','info'],['[ ] ','Abhaken','shieldok'],['1. ','Schritt','route'],['! ','Hinweis','warn']];
var _ixDraw=drawInfos;
drawInfos=function(){try{ixMigrate();}catch(e){}_ixDraw.apply(this,arguments);
 document.querySelectorAll('#iedit .infob').forEach(function(w){var ta=w.querySelector('textarea');if(!ta||w.querySelector('.ixbar'))return;var x=S.infos.find(function(i){return i.id===w.dataset.info;});
  var bar=document.createElement('div');bar.className='ixbar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Zeile formatieren');
  bar.innerHTML=IXBAR.map(function(b){return '<button type="button" class="mini" data-ix="'+esc(b[0])+'">'+ixSvg(b[2])+b[1]+'</button>';}).join('');
  ta.parentNode.insertBefore(bar,ta);var p=ta.nextElementSibling;
  if(p&&p.classList.contains('small'))p.innerHTML='Die Knöpfe formatieren die Zeile mit dem Cursor. „Abhaken“ wird im PDF zum ankreuzbaren Kästchen, ein Hinweis mit Notrufnummer (z. B. „! 112 …“) zum roten Notruf-Banner.';
  var pv=document.createElement('details');pv.className='ixpv';pv.innerHTML='<summary>Vorschau</summary><div class="ixview" data-ixv></div>';(p||ta).after(pv);pv.querySelector('[data-ixv]').innerHTML=ixHtml(x&&x.text);
  ta.rows=Math.max(6,Math.min(18,String(x&&x.text||'').split('\n').length+1));});};
$('iedit').addEventListener('click',function(e){var b=e.target.closest('[data-ix]');if(!b)return;var w=b.closest('.infob'),ta=w&&w.querySelector('textarea');if(!ta)return;
 var v=ta.value,pos=ta.selectionStart==null?v.length:ta.selectionStart,ls=v.lastIndexOf('\n',pos-1)+1,le=v.indexOf('\n',pos);if(le<0)le=v.length;
 var line=v.slice(ls,le).replace(/^\s*(#{1,3}\s*|\[\s*[xX✓]?\s*\]\s*|\d{1,2}[.)]\s+|[-•*–]\s+|!\s*)/,''),pre=b.dataset.ix;
 if(pre==='1. '){var prev=v.slice(0,ls).split('\n').reverse().find(function(z){return z.trim();})||'',m=/^(\d{1,2})[.)]/.exec(prev.trim());pre=(m?+m[1]+1:1)+'. ';}
 ta.value=v.slice(0,ls)+pre+line+v.slice(le);var np2=ls+pre.length+line.length;ta.focus();try{ta.setSelectionRange(np2,np2);}catch(x){}ta.dispatchEvent(new Event('input',{bubbles:true}));});
var ixPvT=null;$('iedit').addEventListener('input',function(e){var w=e.target.closest('.infob');if(!w)return;clearTimeout(ixPvT);ixPvT=setTimeout(function(){var x=S.infos.find(function(i){return i.id===w.dataset.info;}),v=w.querySelector('[data-ixv]');if(x&&v)v.innerHTML=ixHtml(x.text);},250);});
try{var _pf=$('pdfFahrer');if(_pf){_pf.checked=false;var _pl=_pf.closest('label');if(_pl)_pl.hidden=true;}}catch(e){}
function ixHas112(opt){return (S.infos||[]).some(function(x){return !(opt.noInfo||{})[x.id]&&/(^|\D)112(\D|$)/.test(x.text||'');});}

/* ---------- PDF ---------- */
var IXN=0;
function ixKit(c){var P0=c.P0,K={GR:P0.rgb(0.11,0.36,0.27),GRL:P0.rgb(0.55,0.72,0.64),MINT:P0.rgb(0.92,0.96,0.94),RED:P0.rgb(0.74,0.11,0.15),AMB:P0.rgb(1,0.95,0.84),AMBD:P0.rgb(0.8,0.55,0.08),W:P0.rgb(1,1,1)};
 K.icon=function(n,x,yTop,size,col,w){try{c.page.drawSvgPath(ICP[n]||ICP.info,{x:x,y:yTop,scale:size/24,borderColor:col,borderWidth:w||2,borderLineCap:P0.LineCapStyle.Round});}catch(e){}};
 K.rr=function(x,yb,w,h,r,fill,bc,bw){r=Math.min(r,h/2,w/2);var p='M'+r+',0 H'+(w-r)+' Q'+w+',0 '+w+','+r+' V'+(h-r)+' Q'+w+','+h+' '+(w-r)+','+h+' H'+r+' Q0,'+h+' 0,'+(h-r)+' V'+r+' Q0,0 '+r+',0 Z';var o={x:x,y:yb+h};if(fill)o.color=fill;if(bc){o.borderColor=bc;o.borderWidth=bw||0.8;}c.page.drawSvgPath(p,o);};
 K.ctr=function(s,cx,yy,size,bold,col){var t=wa(s),f=bold?c.B:c.F;c.tx(s,cx-f.widthOfTextAtSize(t,size)/2,yy,size,bold,col);};
 K.wrap=function(s,w,size,bold){return c.wrap(s,w,size,bold?c.B:c.F);};
 K.box=function(x,yb,on){try{var cb=c.doc.getForm().createCheckBox('abhaken_'+(++IXN));cb.addToPage(c.page,{x:x,y:yb,width:9,height:9,borderColor:K.GR,borderWidth:0.9,backgroundColor:K.W});if(on)cb.check();}catch(e){c.page.drawRectangle({x:x,y:yb,width:9,height:9,borderColor:K.GR,borderWidth:0.9});}};
 K.lines=function(s,x0,w,size,bold,col,mark,lh){lh=lh||size+4;K.wrap(s,w,size,bold).forEach(function(l,i){c.need(lh+2);if(i===0&&mark)mark(c.y-size);c.tx(l,x0,c.y-size,size,bold,col);c.y-=lh;});};
 K.callout=function(t,x,w){var e=ixEmerg(t);
  if(e){var ls=K.wrap(e.t,w-104,10.5,true),h=Math.max(46,ls.length*14+20);c.need(h+8);var yb=c.y-h;K.rr(x,yb,w,h,8,K.RED);c.tx(e.n,x+16,yb+h/2-9,26,true,K.W);
   ls.forEach(function(l,i){c.tx(l,x+92,yb+h/2+(ls.length-1)*7-4-i*14,10.5,true,K.W);});c.y=yb-10;return;}
  var ls2=K.wrap(t,w-26,9.5,true),h2=ls2.length*13+14;c.need(h2+8);var yb2=c.y-h2;K.rr(x,yb2,w,h2,6,K.MINT);c.page.drawRectangle({x:x,y:yb2,width:3.5,height:h2,color:K.GR});
  ls2.forEach(function(l,i){c.tx(l,x+16,c.y-7-9.5-i*13,9.5,true,c.ink);});c.y=yb2-10;};
 K.title=function(t,sub){c.need(110);if(c.y<c.H-c.MG-100)c.y-=14;var cy=c.y-14;c.page.drawCircle({x:c.MG+14,y:cy,size:14,color:K.GR});K.icon(ixIco(t),c.MG+14-8,cy+8,16,K.W,2.2);
  c.tx(t,c.MG+38,cy-6,16,true,c.ink);if(sub){var sw=c.F.widthOfTextAtSize(wa(sub),8.5);c.tx(sub,c.MG+c.CW-sw,cy-5,8.5,false,c.mute);}
  c.page.drawLine({start:{x:c.MG,y:cy-20},end:{x:c.MG+c.CW,y:cy-20},thickness:1.2,color:K.GR});c.y=cy-32;};
 K.sub=function(t){c.need(46);c.y-=4;K.icon(ixIco(t),c.MG,c.y+1,13,K.GR,2.2);c.tx(t,c.MG+19,c.y-10,11,true,K.GR);c.y-=19;};
 return K;}

function ixSection(c,K,s){var x0=c.MG,W=c.CW;if(s.h)K.sub(s.h);var it=s.it,i=0;
 while(i<it.length){var a=it[i];
  if(a.k==='n'){var run=[];while(i<it.length&&it[i].k==='n')run.push(it[i++]);
   if(run.length>=3&&run.length<=6&&run.every(function(r){return r.t.length<=80;})){var k=run.length,cw=W/k,L=run.map(function(r){return K.wrap(r.t,cw-12,8.5,false);}),mx=Math.max.apply(null,L.map(function(l){return l.length;})),h=30+mx*11+8;
    c.need(h+4);var cy=c.y-13;c.page.drawLine({start:{x:x0+cw/2,y:cy},end:{x:x0+W-cw/2,y:cy},thickness:2,color:K.GRL});
    run.forEach(function(r,j){var cx=x0+cw*j+cw/2;c.page.drawCircle({x:cx,y:cy,size:12,color:K.GR});K.ctr(String(r.n),cx,cy-4,11,true,K.W);L[j].forEach(function(l,li){K.ctr(l,cx,cy-27-li*11,8.5,false,c.ink);});});
    c.y-=h;}
   else run.forEach(function(r){K.lines(r.t,x0+22,W-22,9.5,false,c.ink,function(by){c.page.drawCircle({x:x0+8,y:by+3.3,size:7.5,color:K.GR});K.ctr(String(r.n),x0+8,by+0.3,8,true,K.W);},14);c.y-=2;});
   c.y-=4;continue;}
  if(a.k==='c'){var cr=[];while(i<it.length&&it[i].k==='c')cr.push(it[i++]);var hw=(W-16)/2;
   if(cr.length>=6&&cr.every(function(r){return K.wrap(r.t,hw-16,9.5,false).length===1;})){var rows=Math.ceil(cr.length/2);
    for(var ri=0;ri<rows;ri++){c.need(16);[cr[ri],cr[ri+rows]].forEach(function(r,col){if(!r)return;var xx=x0+col*(hw+16);K.box(xx,c.y-10.5,r.on);c.tx(r.t,xx+15,c.y-9.5,9.5,false,c.ink);});c.y-=15.5;}}
   else cr.forEach(function(r){K.lines(r.t,x0+15,W-15,9.5,false,c.ink,function(by){K.box(x0,by-1.5,r.on);},14);c.y-=1.5;});
   c.y-=4;continue;}
  if(a.k==='b'){K.lines(a.t,x0+12,W-12,9.5,false,c.ink,function(by){c.page.drawCircle({x:x0+3.5,y:by+3.2,size:2,color:K.GR});},13.5);i++;continue;}
  if(a.k==='!'){c.y-=2;K.callout(a.t,x0,W);i++;continue;}
  K.lines(a.t,x0,W,9.5,false,s.h?c.ink:c.mute,null,13.5);c.y-=2;i++;}
 c.y-=8;}

function ixTimeline(c,K,ph){var k=ph.length,gap=10,cw=(c.CW-gap*(k-1))/k,x0=c.MG;
 var D=ph.map(function(s){var T=K.wrap(s.h,cw-16,10,true),I=s.it.filter(function(i){return i.k==='c';}).map(function(i){return {l:K.wrap(i.t,cw-30,8.5,false),on:i.on};}),h=T.length*12.5+6+I.reduce(function(a,i){return a+i.l.length*10.5+4;},0);return {T:T,I:I,h:h};});
 var body=Math.max.apply(null,D.map(function(d){return d.h;}))+14,tot=36+body;if(tot>c.H-2*c.MG-60)return false;
 c.need(tot+6);var cy=c.y-16;c.page.drawLine({start:{x:x0+cw/2,y:cy},end:{x:x0+c.CW-cw/2,y:cy},thickness:2,color:K.GRL});
 ph.forEach(function(s,j){var cx=x0+j*(cw+gap)+cw/2,bx=x0+j*(cw+gap),d=D[j],top=cy-22;
  if(j<k-1){var ax=cx+cw/2+gap/2;c.page.drawSvgPath('M0,0 L6,5 L0,10',{x:ax-3,y:cy+5,borderColor:K.GR,borderWidth:1.6});}
  K.rr(bx,top-body,cw,body,8,K.MINT);c.page.drawCircle({x:cx,y:cy,size:15,color:K.GR});K.icon(ixIco(s.h),cx-8.5,cy+8.5,17,K.W,2.2);
  var yy=top-14;d.T.forEach(function(l){K.ctr(l,cx,yy,10,true,K.GR);yy-=12.5;});yy-=4;
  d.I.forEach(function(it){K.box(bx+10,yy-1.5,it.on);it.l.forEach(function(l){c.tx(l,bx+24,yy,8.5,false,c.ink);yy-=10.5;});yy-=4;});});
 c.y=cy-22-body-12;
 ph.forEach(function(s){s.it.filter(function(i){return i.k==='!';}).forEach(function(i){K.callout(i.t,c.MG,c.CW);});});return true;}

async function pdfInfos(c,inf){var K=ixKit(c);IXN=0;
 c.np();c.band('Infos für die Tour',inf.map(function(x){return x.titel;}).filter(Boolean).join('  ·  '),K.GR);
 inf.forEach(function(x,ix){var S2=ixParse(x.text);if(ix&&c.y<c.MG+230)c.np();K.title(x.titel||'Info');
  for(var i=0;i<S2.length;){if(ixPhase(S2[i])){var run=[];while(i<S2.length&&ixPhase(S2[i])&&run.length<4)run.push(S2[i++]);
    if(run.length>=2&&ixTimeline(c,K,run))continue;run.forEach(function(s){ixSection(c,K,s);});continue;}
   ixSection(c,K,S2[i++]);}
  c.y-=6;});}

/* Länderinfos: Routenleiste, Gemeinsames einmal, je Land Kacheln */
function liCommon(L,f){var cnt={};L.forEach(function(k){var v=(LI[k]||{})[f];if(v)cnt[v]=(cnt[v]||0)+1;});var best=null;Object.keys(cnt).forEach(function(v){if(!best||cnt[v]>cnt[best])best=v;});return best&&cnt[best]>=2?best:null;}
async function pdfLaender(c){var L=(LIREG[regionOf()]||[]).filter(function(k){return LI[k];});if(!L.length)return;var K=ixKit(c);
 c.np();c.band('Länderinfos',L.map(function(k){return LI[k].n;}).join('  >  '),K.GR);
 /* Routenleiste */
 var n=L.length,pw=34,gp=n>1?Math.min(70,(c.CW-n*pw)/(n-1)):0,tw=n*pw+(n-1)*gp,sx=c.MG+(c.CW-tw)/2,ry=c.y-14;
 L.forEach(function(k,j){var x=sx+j*(pw+gp);if(j){var ax=x-gp;c.page.drawLine({start:{x:ax+6,y:ry},end:{x:x-8,y:ry},thickness:1.4,color:K.GRL});c.page.drawSvgPath('M0,0 L5,4 L0,8',{x:x-10,y:ry+4,borderColor:K.GR,borderWidth:1.4});}
  K.rr(x,ry-9,pw,18,9,K.GR);K.ctr(k,x+pw/2,ry-3.5,9,true,K.W);K.ctr(LI[k].n,x+pw/2,ry-21,7,false,c.mute);});
 c.y=ry-34;c.para('Für deutsche Staatsangehörige, Stand Dezember 2026, ohne Gewähr. Bitte vor der Fahrt beim Auswärtigen Amt und ADAC prüfen.',8,false,c.mute,6);
 /* Für alle Länder */
 var cE=liCommon(L,'ein'),cF=liCommon(L,'fs'),kE=L.filter(function(k){return LI[k].ein===cE;}),kF=L.filter(function(k){return LI[k].fs===cF;}),all112=L.every(function(k){return LI[k].nr.some(function(x){return x[0]==='112';});});
 var G=[['Dokumente','Grüne Versicherungskarte, Fahrzeugschein im Original und Vollmacht des Halters mitführen.']];
 if(cE)G.push(['Einreise'+(kE.length<n?' ('+kE.join(', ')+')':''),cE]);if(cF)G.push(['Führerschein'+(kF.length<n?' ('+kF.join(', ')+')':''),cF]);
 G.push(['Schengen-Außengrenze','Mitfahrende ohne EU-Pass werden im EES mit Foto und Fingerabdruck erfasst.']);G.push(['Lkw','Lenk- und Ruhezeiten beachten, außerhalb der EU gilt AETR.']);
 if(all112)G.push(['Notruf','112 gilt in allen Ländern der Route.']);
 var lw=118,GL=G.map(function(g){return {k:K.wrap(g[0],lw-8,8.5,true),v:K.wrap(g[1],c.CW-lw-28,9,false)};}),gh=GL.reduce(function(a,g){return a+Math.max(g.k.length,g.v.length)*12+3;},0)+30;
 c.need(gh+6);var gb=c.y-gh;K.rr(c.MG,gb,c.CW,gh,8,K.MINT);K.icon('globe',c.MG+12,c.y-8,13,K.GR,2.2);c.tx('Für alle Länder der Route',c.MG+30,c.y-18,11,true,K.GR);var yy=c.y-34;
 GL.forEach(function(g){var r=Math.max(g.k.length,g.v.length);g.k.forEach(function(l,i){c.tx(l,c.MG+14,yy-i*12,8.5,true,c.ink);});g.v.forEach(function(l,i){c.tx(l,c.MG+14+lw,yy-i*12,9,false,c.ink);});yy-=r*12+3;});c.y=gb-14;
 try{pdfTempo(c,K,L);}catch(e){console.warn(e);}c.y-=6;
 /* je Land */
 L.forEach(function(k){var x=LI[k],pr=null;(x.hw||[]).forEach(function(h){var m=/Promille\s+(\d+(?:,\d+)?)/i.exec(h);if(m&&pr==null)pr=m[1];});
  var hw=(x.hw||[]).filter(function(h){return !/^Promille\s+[\d,]+\s*$/i.test(h.trim());}),half=(c.CW-14)/2,mp=K.wrap(x.pkw||'–',half,9,false),ml=K.wrap(x.lkw||'–',half,9,false),
   ext=[];if(x.ein&&x.ein!==cE)ext.push(['Einreise',x.ein]);if(x.fs&&x.fs!==cF)ext.push(['Führerschein',x.fs]);
  var est=26+46+16+Math.max(mp.length,ml.length)*12+hw.length*13+ext.length*26+(x.warn?40:0)+30;c.need(Math.min(est,420));
  var hy=c.y-2;K.rr(c.MG,hy-18,32,18,9,K.GR);K.ctr(k,c.MG+16,hy-12.5,9,true,K.W);c.tx(x.n,c.MG+42,hy-14,14,true,c.ink);c.y=hy-28;
  /* Kacheln */
  var tl=x.nr.map(function(r){return {v:r[0],l:r[1],red:r[0]==='112'};});if(pr!=null)tl.push({v:pr+' ‰',l:'Promillegrenze',amb:true});
  var tw2=Math.min(86,(c.CW-(tl.length-1)*6)/tl.length),ty=c.y-40;
  tl.forEach(function(t,j){var tx0=c.MG+j*(tw2+6);K.rr(tx0,ty,tw2,40,6,t.red?K.RED:t.amb?K.AMB:K.MINT);var col=t.red?K.W:c.ink;K.ctr(t.v,tx0+tw2/2,ty+21,15,true,col);
   var lb=wa(t.l);while(c.F.widthOfTextAtSize(lb,7)>tw2-6&&lb.length>3)lb=lb.slice(0,-2);K.ctr(lb,tx0+tw2/2,ty+8,7,false,t.red?K.W:c.mute);});
  c.y=ty-12;
  /* Maut */
  c.need(16+Math.max(mp.length,ml.length)*12);c.tx('MAUT PKW (BIS 3,5 T)',c.MG,c.y-8,7.5,true,c.mute);c.tx('MAUT LKW UND BUS',c.MG+half+14,c.y-8,7.5,true,c.mute);c.y-=13;
  var my=c.y;mp.forEach(function(l,i){c.tx(l,c.MG,my-9-i*12,9,false,c.ink);});ml.forEach(function(l,i){c.tx(l,c.MG+half+14,my-9-i*12,9,false,c.ink);});c.y=my-Math.max(mp.length,ml.length)*12-6;
  hw.forEach(function(h){K.lines(h,c.MG+12,c.CW-12,9,false,c.ink,function(by){c.page.drawCircle({x:c.MG+3.5,y:by+3,size:2,color:K.GR});},12.5);});
  ext.forEach(function(e){K.lines(e[0]+': '+e[1],c.MG,c.CW,9,false,c.ink,null,12.5);});
  if(x.warn){c.y-=2;var ws=K.wrap('Achtung: '+x.warn,c.CW-26,9,true),wh=ws.length*12+12;c.need(wh+4);var wb=c.y-wh;K.rr(c.MG,wb,c.CW,wh,6,K.AMB);c.page.drawRectangle({x:c.MG,y:wb,width:3.5,height:wh,color:K.AMBD});ws.forEach(function(l,i){c.tx(l,c.MG+14,c.y-6-9-i*12,9,true,c.ink);});c.y=wb-6;}
  var ln=(x.l||[]).concat(x.g||[]);if(ln.length)K.lines(ln.map(function(l){return l[0]+': '+l[1].replace(/^https?:\/\//,'').replace(/%[0-9A-F]{2}/gi,'').slice(0,60);}).join('   ·   '),c.MG,c.CW,7.5,false,c.mute,null,10);
  c.y-=8;c.need(20);c.page.drawLine({start:{x:c.MG,y:c.y},end:{x:c.MG+c.CW,y:c.y},thickness:0.6,color:c.lineC});c.y-=14;});}

/* Sprachhilfe: nach Themen gruppiert */
function pdfSprache(c){var L=SPREG[regionOf()]||[];if(!L.length)return;var K=ixKit(c);
 L.forEach(function(k){var i=SPI[k],cyr=k==='bg'||k==='ru',cats=[];SPP.forEach(function(p){var g=cats.find(function(x){return x.n===p[0];});if(!g){g={n:p[0],r:[]};cats.push(g);}g.r.push(p);});
  c.np();c.band('Sprachhilfe',SPL[k].n+(cyr?' · in lateinischer Umschrift':''),K.GR);
  if(cyr)c.para('Umschrift für die deutsche Aussprache. Die Originalschrift zeigt die App unter „Sprachhilfe“ groß an, zum Vorzeigen.',8.5,false,c.mute,6);
  cats.forEach(function(g){K.sub(g.n);c.table([{t:'Deutsch',w:200},{t:SPL[k].n,w:c.CW-200,bold:true}],g.r.map(function(p){var x=spSplit(p[i]);return {cells:[p[1],cyr?(x.tr||x.t):x.t]};}));c.y-=8;});
  c.para('Übersetzungen nicht von Muttersprachlern geprüft.',8,false,c.mute,4);});}

/* ===== Tempolimits je Land: App (Länderinfos, Roadbook), PDF, HTML =====
   Werte: [innerorts, außerorts, Schnellstraße, Autobahn]; "Wert|Zusatz"; "–" = keine allgemeine Regel bzw. keine Autobahn.
   Quellen: ADAC Tempolimits in Europa (Pkw, Stand 04/2026), DHL Freight Tempolimit Lkw in Europa (Lkw ab 3,5 t, Stand 08/2026). Innerorts Pkw: allgemeine Regel 50 km/h, Albanien 40 km/h. */
var TEMPO={
 DE:{p:['50','100','100|mehrspurig: Richtwert 130','130|Richtwert, kein Limit'],l:['50','80|ab 7,5 t: 60','80','80']},
 AT:{p:['50','100','100','130|teils nachts 110, IG-L 100'],l:['50','70','80','80']},
 CZ:{p:['50','90','110','130'],l:['50','80','80','80']},
 SK:{p:['50','90','–','130|Stadtautobahn 90'],l:['50','80','80','80']},
 HU:{p:['50','90','110','130'],l:['50','70','70','80']},
 SI:{p:['50','90','110','130'],l:['50','80|ab 7,5 t: 70','80|ab 7,5 t: 70','80']},
 HR:{p:['50','90','110','130'],l:['50','70','70','80']},
 BA:{p:['50','80','100','130'],l:['60','80','80','80']},
 RS:{p:['50','80','100','130'],l:['50','70','70','80']},
 ME:{p:['50','80','–','100'],l:['50','60','80','–']},
 MK:{p:['50','80','110','130'],l:['40','80|ab 7,5 t: 70','80|ab 7,5 t: 70','80|ab 7,5 t: 70']},
 AL:{p:['40','80','90','110'],l:['35','70','70','80']},
 GR:{p:['50','90|teils 110','–','130'],l:['50','80','90|ab 5 t: 70','90|ab 5 t: 70']},
 RO:{p:['50','90','100','130'],l:['50','80|ab 7,5 t: 70','90|ab 7,5 t: 80','100|ab 7,5 t: 90']},
 BG:{p:['50','90','–','130'],l:['50','80|mit Anhänger: 70','80|mit Anhänger: 70','100']},
 MD:{p:['50','80','110','–'],l:['50','70','90','–']}};
var TPCOL=['Innerorts','Außerorts','Schnellstraße','Autobahn'],TPSRC='Quellen: ADAC (Pkw, 04/2026), DHL Freight (Lkw über 3,5 t, 08/2026). Ohne Gewähr, die Beschilderung geht immer vor. Reisebusse: eigene Grenzen je Land, meist 80 bis 100 km/h auf Autobahnen.';
function tpV(v){var p=String(v||'–').split('|');return {n:p[0],t:p[1]||'',rw:/^Richtwert/.test(p[1]||'')};}
function tpSign(v,cls){var x=tpV(v);return '<span class="tpc'+(cls?' '+cls:'')+'"><span class="tps'+(x.n==='–'?' no':x.rw?' rw':'')+'">'+esc(x.n)+'</span>'+(x.t?'<small>'+esc(x.t)+'</small>':'')+'</span>';}
function tpHtml(c){var x=TEMPO[c];if(!x)return '';
 return '<h4>Tempolimits (km/h)</h4><div class="tpg"><div class="tph"><span></span>'+TPCOL.map(function(t){return '<span>'+t+'</span>';}).join('')+'</div>'
  +[['Pkw','p'],['Lkw über 3,5 t','l']].map(function(r){return '<div class="tpr"><b>'+r[0]+'</b>'+x[r[1]].map(function(v){return tpSign(v);}).join('')+'</div>';}).join('')+'</div>';}
/* App: Länderinfos-Karte und Roadbook-Ansicht */
var _tpLi=liDraw;liDraw=function(){_tpLi.apply(this,arguments);var host=$('libody');if(!host)return;
 host.querySelectorAll('details.licard:not(.ligen)').forEach(function(d){var c=(d.querySelector('.licc')||{}).textContent,b=d.querySelector('.libody');if(!c||!b||b.querySelector('.tpg'))return;var t=b.querySelector('.litel');var w=document.createElement('div');w.innerHTML=tpHtml(c);if(t)t.after.apply(t,[].slice.call(w.childNodes));else b.prepend.apply(b,[].slice.call(w.childNodes));});};
function tpRbDraw(){var el=$('otempo');if(!el)return;var L=LIREG[regionOf()]||[];L=L.filter(function(c){return TEMPO[c];});el.innerHTML=L.length?'<h3 class="rbh">Tempolimits auf der Route</h3>'+L.map(function(c){return '<div class="tpcard"><b><span class="licc">'+c+'</span> '+esc(LI[c]?LI[c].n:c)+'</b>'+tpHtml(c).replace(/<h4>.*?<\/h4>/,'')+'</div>';}).join('')+'<p class="small mute">'+esc(TPSRC)+'</p>':'';}
(function(){var r=$('rb-rueck');if(r&&!$('rb-tempo')){var s=document.createElement('section');s.className='rbsec';s.id='rb-tempo';s.innerHTML='<div id="otempo"></div>';r.after(s);}})();
var _tpRb=renderRoadbook;renderRoadbook=function(){_tpRb.apply(this,arguments);try{tpRbDraw();}catch(e){}};

/* PDF: Übersicht mit Verkehrszeichen */
function pdfTempo(c,K,L){L=L.filter(function(k){return TEMPO[k];});if(!L.length)return;var P0=c.P0,RED=P0.rgb(0.8,0.1,0.12),BLU=P0.rgb(0.1,0.35,0.7),lw=96,cw=(c.CW-lw)/8;
 var rows=L.map(function(k){var v=TEMPO[k].p.concat(TEMPO[k].l).map(tpV),nl=Math.max.apply(null,v.map(function(x){return x.t?K.wrap(x.t,cw-4,6,false).length:0;}));return {k:k,v:v,h:30+nl*7.5};});
 var hh=44+rows.reduce(function(a,r){return a+r.h;},0);c.need(Math.min(hh+40,360));K.sub('Tempolimits in km/h');
 var hdr=function(){var y0=c.y;c.page.drawRectangle({x:c.MG,y:y0-30,width:c.CW,height:30,color:K.MINT});
  [['Pkw bis 3,5 t',0],['Lkw über 3,5 t',4]].forEach(function(g){var gx=c.MG+lw+g[1]*cw;K.ctr(g[0],gx+2*cw,y0-11,8.5,true,K.GR);if(g[1])c.page.drawLine({start:{x:gx,y:y0-2},end:{x:gx,y:y0-30},thickness:0.8,color:K.GRL});});
  TPCOL.concat(TPCOL).forEach(function(t,i){K.ctr(t==='Schnellstraße'?'Schnellstr.':t,c.MG+lw+i*cw+cw/2,y0-24,6.5,false,c.mute);});c.y=y0-34;};
 hdr();
 rows.forEach(function(r){if(c.y-r.h<c.MG+24){c.np();hdr();}var cy=c.y-14;K.rr(c.MG,cy-8,26,16,8,K.GR);K.ctr(r.k,c.MG+13,cy-3,7.5,true,K.W);c.tx(LI[r.k]?LI[r.k].n:r.k,c.MG+31,cy-3,8.5,true,c.ink);
  r.v.forEach(function(x,i){var cx=c.MG+lw+i*cw+cw/2;
   if(x.n==='–')K.ctr('–',cx,cy-3,10,false,c.mute);
   else if(x.rw){K.rr(cx-11,cy-11,22,22,3,BLU);K.ctr(x.n,cx,cy-3.5,8.5,true,K.W);}
   else{c.page.drawCircle({x:cx,y:cy,size:11,color:K.W,borderColor:RED,borderWidth:2.6});K.ctr(x.n,cx,cy-3.5,9,true,c.ink);}
   if(x.t)K.wrap(x.t,cw-4,6,false).forEach(function(l,li){K.ctr(l,cx,cy-19-li*7.5,6,false,c.mute);});});
  c.page.drawLine({start:{x:c.MG+lw+4*cw,y:c.y},end:{x:c.MG+lw+4*cw,y:c.y-r.h},thickness:0.8,color:K.GRL});
  c.y-=r.h;c.page.drawLine({start:{x:c.MG,y:c.y+1},end:{x:c.MG+c.CW,y:c.y+1},thickness:0.4,color:c.lineC});});
 c.y-=4;K.lines(TPSRC+' Blaues Feld = Richtgeschwindigkeit.',c.MG,c.CW,7.5,false,c.mute,null,10);c.y-=8;}

/* ===== Navigation: Links für Waze, Google Maps, Apple Karten ===== */
function navUrls(lat,lon){var ll=(+lat).toFixed(6)+','+(+lon).toFixed(6);return [['Waze','https://waze.com/ul?ll='+ll+'&navigate=yes','#1f9bd1'],['Google Maps','https://www.google.com/maps/dir/?api=1&destination='+ll+'&travelmode=driving','#1a73e8'],['Apple Karten','https://maps.apple.com/?daddr='+ll+'&dirflg=d','#3c3c43']];}
/* drei Knöpfe im PDF, antippbar; gibt die Höhe zurück */
function pdfNav(P0,doc,page,F,B,x,yTop,w,lat,lon){var U=navUrls(lat,lon),g=6,bw=(w-2*g)/3,h=20,ARR='M3 11l18-8l-8 18l-2-8z';
 U.forEach(function(u,i){var bx=x+i*(bw+g),yb=yTop-h,col=hexRgb(P0,u[2]),r=6,p='M'+r+',0 H'+(bw-r)+' Q'+bw+',0 '+bw+','+r+' V'+(h-r)+' Q'+bw+','+h+' '+(bw-r)+','+h+' H'+r+' Q0,'+h+' 0,'+(h-r)+' V'+r+' Q0,0 '+r+',0 Z';
  page.drawSvgPath(p,{x:bx,y:yb+h,color:col});page.drawSvgPath(ARR,{x:bx+7,y:yb+h-4.5,scale:11/24,color:P0.rgb(1,1,1)});
  var t=wa(u[0]),s=8.5;while(B.widthOfTextAtSize(t,s)>bw-26&&s>6)s-=0.5;page.drawText(t,{x:bx+22,y:yb+h/2-s/2+1.2,size:s,font:B,color:P0.rgb(1,1,1)});
  pdfLink(P0,doc,page,bx,yb,bw,h,u[1]);});
 return h;}

/* ===== Roadbook als Web-Seite: eine HTML-Datei zum Teilen (WhatsApp, E-Mail) und offline Speichern ===== */
async function rbhMap(key,w){try{var c=M[key],j=NEED[key];if(!(c&&c.url&&j&&c.sig===j.sig))return '';return await smallJpg(c.url,w||720,0.62);}catch(e){return '';}}
function rbhNav(lat,lon){if(lat==null)return '';return '<div class="nav">'+navUrls(lat,lon).map(function(u){return '<a class="nv" style="background:'+u[2]+'" href="'+esc(u[1])+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z"/></svg>'+esc(u[0])+'</a>';}).join('')+'</div>';}
function rbhTel(t,cc){var tl=telIntl(t,cc);if(!tl)return esc(t||'');return '<a class="tel" href="tel:'+esc(tl)+'">'+esc(t)+'</a>';}
function rbhWa(t,cc){var tl=telIntl(t,cc);return tl&&/^\+/.test(tl)?'<a class="wa" href="https://wa.me/'+tl.replace(/\D/g,'')+'" target="_blank" rel="noopener">WhatsApp</a>':'';}
var RBH_JS='(function(){var T0=Date.now(),HID=0;document.addEventListener("visibilitychange",function(){if(document.hidden)HID=Date.now();else if(HID&&Date.now()-HID>120000&&navigator.onLine!==false&&/rb\\.html$/.test(location.pathname))location.reload();});})();'
+'(function(){var KEY=%KEY%,mem={};function ld(){try{var v=localStorage.getItem(KEY);return v?JSON.parse(v):mem;}catch(e){return mem;}}function sv(o){mem=o;try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}'
+'function up(){var o=ld(),first={},cnt={};[].forEach.call(document.querySelectorAll("details.et[data-k]"),function(d){var g=d.dataset.g,on=!!o[d.dataset.k];cnt[g]=cnt[g]||[0,0];cnt[g][1]++;if(on)cnt[g][0]++;d.classList.toggle("done",on);d.classList.remove("next");var b=d.querySelector(".dnf");if(b)b.textContent=on?"Erledigt \u2013 r\u00fcckg\u00e4ngig machen":"Etappe erledigt";var s=d.querySelector(".dnb");if(s){s.setAttribute("aria-pressed",on?"true":"false");s.setAttribute("aria-label",on?"Erledigt, antippen zum R\u00fcckg\u00e4ngigmachen":"Etappe als erledigt markieren");}if(!on&&!first[g])first[g]=d;});'
+'Object.keys(first).forEach(function(g){if(cnt[g][0])first[g].classList.add("next");});[].forEach.call(document.querySelectorAll("[data-pg]"),function(p){var c=cnt[p.dataset.pg]||[0,0],t=p.querySelector("b"),r=p.querySelector(".pgr");t.textContent=c[0]===c[1]&&c[1]?"Alle "+c[1]+" Etappen erledigt":c[0]+" von "+c[1]+" Etappen erledigt";p.querySelector("i").style.width=(c[1]?Math.round(100*c[0]/c[1]):0)+"%";p.classList.toggle("full",c[1]>0&&c[0]===c[1]);r.hidden=!c[0];});}'
+'function tog(d){var o=ld(),k=d.dataset.k;if(o[k])delete o[k];else{o[k]=Date.now();d.open=false;}sv(o);up();if(o[k]){var n=document.querySelector("details.et.next[data-g=\\""+d.dataset.g+"\\"]");if(n)setTimeout(function(){n.scrollIntoView({behavior:"smooth",block:"center"});},150);}}'
+'document.addEventListener("click",function(e){var t=e.target.closest(".dnb,.dnf");if(t){e.preventDefault();e.stopPropagation();tog(t.closest("details.et"));return;}var r=e.target.closest(".pgr");if(r){if(r.dataset.s!=="1"){r.dataset.s="1";r.textContent="Wirklich zur\u00fccksetzen?";setTimeout(function(){r.dataset.s="";r.textContent="Zur\u00fccksetzen";},4000);return;}r.dataset.s="";r.textContent="Zur\u00fccksetzen";var g=r.closest("[data-pg]").dataset.pg,o=ld();Object.keys(o).forEach(function(k){if(k.indexOf(g+"|")===0)delete o[k];});sv(o);up();}},true);'
+'document.addEventListener("keydown",function(e){var t=e.target;if(t.classList&&t.classList.contains("dnb")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();tog(t.closest("details.et"));}});up();})();';
var RBH_CSS=':root{--g:#1c5c45;--g2:#e9f3ee;--ink:#14201b;--mu:#5b6b65;--li:#d5dfda;--red:#bd1c26;--amb:#fff3dc;--bg:#f4f7f5;--card:#fff}'
+'@media (prefers-color-scheme:dark){:root{--g2:#1e3029;--ink:#e8efeb;--mu:#a3b2ab;--li:#33433c;--bg:#0f1714;--card:#17221d;--amb:#3a2f17}}'
+'*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-text-size-adjust:100%}'
+'a{color:var(--g)}@media (prefers-color-scheme:dark){a{color:#7fd1ad}}'
+'.hero{position:relative;color:#fff;background:#1c5c45 center/cover no-repeat;padding:28px 18px 22px;min-height:230px;display:flex;flex-direction:column;justify-content:flex-end}.hero::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.6))}.hero>*{position:relative}'
+'.hero .ey{font-size:12px;font-weight:700;letter-spacing:.08em;opacity:.9}.hero h1{margin:4px 0 0;font-size:40px;line-height:1;letter-spacing:.02em}.hero h2{margin:6px 0 4px;font-size:22px}.hero p{margin:0;font-size:14px;opacity:.95}.hero img.lg{position:absolute;right:16px;top:16px;height:56px}'
+'.chips{position:sticky;top:0;z-index:5;display:flex;gap:8px;overflow-x:auto;padding:10px 14px;background:var(--card);border-bottom:1px solid var(--li)}.chips a{flex:none;text-decoration:none;color:var(--ink);background:var(--g2);border-radius:99px;padding:7px 13px;font-size:14px;font-weight:600}'
+'main{max-width:760px;margin:0 auto;padding:12px 14px 40px}section{margin:20px 0}h3{display:flex;align-items:center;gap:10px;font-size:21px;margin:26px 0 10px}h3::before{content:"";width:10px;height:22px;border-radius:4px;background:var(--g)}'
+'.card{background:var(--card);border-radius:16px;padding:14px 16px;margin:10px 0;box-shadow:0 1px 3px rgba(0,0,0,.08)}.mu{color:var(--mu)}.small{font-size:13px}'
+'.sos{display:flex;align-items:center;gap:14px;background:var(--red);color:#fff;border-radius:16px;padding:14px 18px;text-decoration:none;margin:12px 0}.sos b{font-size:38px;line-height:1}.sos span{font-weight:600}'
+'.k{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}.k .n{flex:1 1 180px}.k .n b{display:block}.tel,.wa{display:inline-block;text-decoration:none;font-weight:700;border-radius:10px;padding:8px 12px;background:var(--g2)}.wa{background:#e7f7ec;color:#167a3a}@media (prefers-color-scheme:dark){.wa{background:#193826;color:#8de0a9}}'
+'.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.tiles div{background:var(--card);border-radius:14px;padding:10px 12px;box-shadow:0 1px 3px rgba(0,0,0,.06)}.tiles b{display:block;font-size:19px}.tiles span{font-size:12px;color:var(--mu)}'
+'details.et{background:var(--card);border-radius:16px;margin:10px 0;box-shadow:0 1px 3px rgba(0,0,0,.08);overflow:hidden}details.et>summary{list-style:none;cursor:pointer;padding:14px 16px;display:flex;gap:12px;align-items:center}details.et>summary::-webkit-details-marker{display:none}'
+'.no{flex:none;width:38px;height:38px;border-radius:50%;background:var(--g);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}.rk .no{background:#1f4a80}.et summary .t{flex:1;min-width:0}.et summary .t b{display:block}.et summary .t span{font-size:13px;color:var(--mu)}.et summary::after{content:"\\203A";font-size:26px;color:var(--mu);transition:transform .2s}.et[open] summary::after{transform:rotate(90deg)}'
+'.eb{padding:0 16px 16px}.row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.row div span{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--mu);text-transform:uppercase}.dr{background:var(--g2);border-radius:10px;padding:8px 12px;font-weight:600;margin:10px 0}'
+'.nav{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.nv{display:flex;align-items:center;justify-content:center;gap:6px;color:#fff!important;text-decoration:none;font-weight:700;font-size:14px;border-radius:12px;padding:12px 6px;text-align:center}.nv svg{width:16px;height:16px;fill:#fff;flex:none}'
+'img.map{width:100%;border-radius:12px;display:block;margin-top:8px}.hint{color:#1f4a80;font-weight:600}.warn{background:var(--amb);border-radius:10px;padding:8px 12px}'
+'table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;padding:7px 6px;border-bottom:1px solid var(--li);vertical-align:top}thead th{font-size:12px;color:var(--mu)}.tw{overflow-x:auto}'
+'.licc{display:inline-block;background:var(--g);color:#fff;border-radius:99px;padding:1px 8px;font-size:12px;font-weight:700}.nr{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.nr a{text-decoration:none;background:var(--g2);border-radius:12px;padding:6px 12px;color:var(--ink)}.nr a b{display:block;font-size:20px}.nr a.r{background:var(--red);color:#fff}'
+'.tpg{display:grid;gap:6px;margin:8px 0}.tph,.tpr{display:grid;grid-template-columns:76px repeat(4,1fr);gap:4px;text-align:center;align-items:start}.tph span{font-size:11px;color:var(--mu)}.tpr b{text-align:left;font-size:13px;align-self:center}.tpc{display:flex;flex-direction:column;align-items:center;gap:2px}.tpc small{font-size:10px;color:var(--mu);line-height:1.15}'
+'.tps{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;border:4px solid #d0242b;background:#fff;color:#111;font-weight:800;font-size:13px;letter-spacing:-.4px}.tps.rw{border-radius:6px;border:0;background:#1f5bb3;color:#fff}.tps.no{border:0;background:none;color:var(--mu);font-weight:400}'
+'.ixs h5{font-size:16px;color:var(--g);margin:14px 0 6px}.ixs.ph{background:var(--g2);border-radius:12px;padding:4px 12px 8px}.ixb{position:relative;padding-left:16px;margin:3px 0}.ixb::before{content:"";position:absolute;left:4px;top:.65em;width:6px;height:6px;border-radius:50%;background:var(--g)}'
+'.ixc{display:flex;gap:9px;margin:4px 0}.ixbox{flex:none;width:16px;height:16px;border:2px solid var(--g);border-radius:4px;margin-top:3px}.ixn{display:flex;gap:10px;margin:5px 0}.ixn>span{flex:none;width:24px;height:24px;border-radius:50%;background:var(--g);color:#fff;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center}'
+'.ixco{background:var(--g2);border-left:4px solid var(--g);border-radius:8px;padding:8px 12px;margin:8px 0;font-weight:600}.ixem{display:flex;align-items:center;gap:14px;background:var(--red);color:#fff;border-radius:12px;padding:10px 14px;margin:8px 0}.ixem b{font-size:30px}.ixs p{margin:4px 0}.ixs .ico{display:none}'
+'.mt{font-size:13px;line-height:1.4;margin:6px 0;padding:6px 10px;border-radius:8px;background:var(--g2)}.mt.a{background:var(--amb)}.mt span{color:var(--mu)}'
+'.dnb{flex:none;width:34px;height:34px;border-radius:50%;border:2.5px solid var(--li);display:flex;align-items:center;justify-content:center;cursor:pointer}.dnb::after{content:"";width:12px;height:7px;border:solid var(--li);border-width:0 0 3px 3px;transform:rotate(-45deg) translate(1px,-1px)}.dnb[aria-pressed=true]{background:var(--g);border-color:var(--g)}.dnb[aria-pressed=true]::after{border-color:#fff}'
+'.dnf{display:block;width:100%;margin-top:12px;border:0;border-radius:12px;padding:13px;font:inherit;font-weight:700;background:var(--g);color:#fff;cursor:pointer}details.done .dnf{background:var(--g2);color:var(--ink)}'
+'details.et.done{opacity:.55;filter:grayscale(1)}details.et.done .t b{text-decoration:line-through;text-decoration-thickness:1px}details.et.next{box-shadow:0 0 0 2.5px var(--g),0 2px 8px rgba(0,0,0,.12)}details.et.next .t>span::before{content:"N\\0000E4CHSTE ETAPPE \\00B7  ";font-weight:800;color:var(--g)}'
+'.prog{background:var(--card);border-radius:14px;padding:10px 14px;margin:10px 0;box-shadow:0 1px 3px rgba(0,0,0,.06)}.pgt{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px}.pgr{border:0;background:none;color:var(--mu);font:inherit;font-size:13px;text-decoration:underline;cursor:pointer}.pgb{height:10px;border-radius:99px;background:var(--g2);margin-top:8px;overflow:hidden}.pgb i{display:block;height:100%;background:var(--g);border-radius:99px;transition:width .3s}.prog.full .pgt b{color:var(--g)}'
+'.mtchips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.mtchip{border-radius:10px;padding:5px 10px;font-weight:700;font-size:14px;background:var(--g2)}.mtchip small{display:block;font-weight:400;font-size:11px;color:var(--mu)}.mtchip.a{background:var(--amb)}.mtchip.o,.mtchip.n{background:none;border:1px solid var(--li)}.card.mact{border-left:5px solid #c98a00}'
+'.sp td:last-child{font-weight:700}.sp small{display:block;font-weight:400;color:var(--mu)}footer{text-align:center;font-size:12px;color:var(--mu);padding:20px 14px 40px}';
async function buildRoadbookHtml(opt){opt=opt||pdfOpt();var R=sched(),st=R.rows,last=st[st.length-1],L=LIREG[regionOf()]||[],cc=CC[regionOf()],h=[],nav=[];
 var cover='';try{var cv=document.createElement('canvas');cv.width=700;cv.height=990;await drawCover(cv,false);cover=cv.toDataURL('image/jpeg',0.62);}catch(e){}
 var yr=String(S.date||'').slice(0,4),title='Roadbook '+(tourLabel()||'Weihnachtspäckchenkonvoi');
 function sec(id,t,body){if(!body)return;nav.push([id,t]);h.push('<section id="'+id+'"><h3>'+esc(t)+'</h3>'+body+'</section>');}
 /* Kopf */
 var RB=rueckOn()?withTrip(S.rueck,sched):null;
 var head='<header class="hero"'+(cover?' style="background-image:url('+cover+')"':'')+'>'+(LOGO?'<img class="lg" src="'+LOGO+'" alt="">':'')+'<div class="ey">WEIHNACHTSPÄCKCHENKONVOI'+(yr?' '+yr:'')+'</div><h1>ROADBOOK</h1><h2>'+esc(regionSub()||tourLabel())+'</h2><p>'+esc(stName(st[0].s))+' → '+esc(stName(last.s))+'</p><p>Abfahrt '+esc(stamp(st[0].dep))+(RB?' · Rückfahrt '+esc(stamp(RB.rows[0].dep)):'')+'</p></header>';
 /* Notruf und Kontakte */
 var ks=S.kontakte.filter(function(k){return (k.name||k.tel)&&k.tel!=='112';});
 sec('kontakte','Kontakte','<a class="sos" href="tel:112"><b>112</b><span>Euronotruf, rund um die Uhr, in allen Ländern der Route</span></a>'+ks.map(function(k){return '<div class="card k"><div class="n"><span class="mu small">'+esc(k.rolle||'Ansprechpartner')+'</span><b>'+esc(k.name||'')+'</b></div>'+(k.tel?rbhTel(k.tel)+rbhWa(k.tel):'')+'</div>';}).join(''));
 /* Fahrzeuge */
 var fr=fzRows().filter(filledFz);
 if(fr.length)sec('fahrzeuge','Fahrzeuge','<div class="card tw"><table><thead><tr><th>Fahrzeug</th><th>Kennzeichen</th><th>Tourleitung</th><th>Besatzung</th></tr></thead><tbody>'+fr.map(function(x){return '<tr><td><b>'+esc(x.o.ruf||x.lab)+'</b></td><td>'+esc(x.o.kz||'–')+'</td><td>'+esc(x.o.leiter||'')+'</td><td>'+esc(x.o.crew||'')+'</td></tr>';}).join('')+'</tbody></table></div>');
 /* Etappen */
 async function trip(RX,kp,rk){var s=RX.rows,l=s[s.length-1],o='<div class="tiles"><div><b>'+kmf(RX.total)+'</b><span>Strecke</span></div><div><b>'+hm(RX.drive)+'</b><span>Fahrzeit</span></div><div><b>'+esc(tfmt.format(s[0].dep))+'</b><span>Abfahrt '+esc(dfmt.format(s[0].dep))+'</span></div><div><b>'+(RX.total>0?esc(tfmt.format(l.arr)):'–')+'</b><span>Ankunft'+(RX.total>0?' '+esc(dfmt.format(l.arr)):'')+'</span></div></div>';
  var ovm=await rbhMap(kp+'ov',900);if(ovm)o+='<img class="map" src="'+ovm+'" alt="Übersichtskarte">';
  if(opt.et!==false&&RX.etappen.length)o+='<div class="prog" data-pg="'+(rk?'r':'h')+'"><div class="pgt"><b>0 von '+RX.etappen.length+' Etappen erledigt</b><button type="button" class="pgr" hidden>Zurücksetzen</button></div><div class="pgb"><i style="width:0"></i></div></div>';
  if(opt.et!==false)for(var ei=0;ei<RX.etappen.length;ei++){var e=RX.etappen[ei],a=e.from,b=e.to,so=b.s.o,notes=[];
   try{var fpd=fpFrom(a.s.key);if(fpd.length)notes.push('<p class="dr">Am Steuer: '+esc(fpd.join(' · '))+'</p>');}catch(x){}
   try{if(typeof mautEt==='function')mautEt(a,b,ei===0).forEach(function(mx){notes.push('<p class="mt'+(mx.act?' a':'')+'"><b>Maut '+esc(mx.n)+':</b> '+mx.p.map(function(q){return esc(q.c)+' '+(q.a?'<b>'+esc(q.t)+'</b>':esc(q.t));}).join(' · ')+(mx.note?'<br><span>'+esc(mx.note)+'</span>':'')+'</p>');});}catch(x){}
   e.hints.forEach(function(hh){notes.push('<p class="hint">'+esc(stName(hh.s)+(hh.s.o.note?': '+hh.s.o.note:''))+'</p>');});
   e.splits.forEach(function(t){notes.push('<p class="hint">Konvoiteilung: '+esc((t.name||'Team')+' fährt weiter nach '+(t.ziel&&t.ziel.name||'?'))+'</p>');});
   if(b.dwell)notes.push('<p class="hint">'+esc(label(b.s)+': '+dwTxt(b)+(vt(b.s)==='aufenthalt'?'':' Aufenthalt')+(isPause(b.s)&&needCard()?', Lkw: Fahrerkarte des neuen Fahrers stecken':''))+'</p>');
   var m=await rbhMap(kp+'et'+ei,720);
   var dk=(rk?'r':'h')+'|'+stName(a.s)+'>'+stName(b.s);
   o+='<details class="et'+(rk?' rk':'')+'" data-g="'+(rk?'r':'h')+'" data-k="'+esc(dk)+'"><summary><span class="no">'+(ei+1)+'</span><span class="t"><b>'+esc(stName(a.s))+' → '+esc(stName(b.s))+'</b><span>'+esc(dfmt.format(a.dep)+' '+tfmt.format(a.dep))+' bis '+esc(tfmt.format(b.arr))+' · '+kmf(e.km)+' · ca. '+hm(e.min)+'</span></span><span class="dnb" role="button" tabindex="0" aria-pressed="false" aria-label="Etappe als erledigt markieren"></span></summary><div class="eb">'
    +'<div class="row"><div><span>Abfahrt</span>'+esc(stamp(a.dep))+'</div><div><span>Ankunft</span>'+esc(stamp(b.arr))+'</div></div>'+notes.join('')
    +'<p><span class="mu small">'+esc(label(b.s).toUpperCase())+'</span><br><b>'+esc(stName(b.s))+'</b>'+(so.addr?'<br>'+esc(so.addr):'')+(so.lat!=null?'<br><span class="mu small">'+so.lat.toFixed(5)+', '+so.lon.toFixed(5)+'</span>':'')+(so.note?'<br>'+esc(so.note):'')+'</p>'
    +rbhNav(so.lat,so.lon)+(m?'<img class="map" src="'+m+'" alt="Karte Etappe '+(ei+1)+'">':'')+'<button type="button" class="dnf">Etappe erledigt</button></div></details>';}
  return o;}
 if(opt.trip!=='rueck')sec('hin',RB?'Hinfahrt':'Fahrt',await trip(R,'',false));
 /* Übernachtungen */
 var UL=uList();if(UL.length)sec('unterkunft','Übernachtungen',UL.map(function(u){var rooms=uRoomsSorted(u);return '<div class="card"><b style="font-size:18px">'+esc(u.name||'Unterkunft')+'</b><div class="mu small">'+esc([u.art,uZeitraum(u)].filter(Boolean).join(' · '))+'</div>'+(u.addr?'<p>'+esc(u.addr)+'</p>':'')+(u.tel?'<p>'+rbhTel(u.tel,CC[u.reg||regionOf()])+'</p>':'')+(u.hinweis?'<p class="hint">'+esc(u.hinweis)+'</p>':'')+rbhNav(u.lat,u.lon)
  +(rooms.length?'<details><summary>Zimmerbelegung ('+rooms.length+')</summary><div class="tw"><table><tbody>'+rooms.map(function(z){return '<tr><td>'+esc(z.nr||'–')+'</td><td>'+(z.typ==='EZ'?'EZ':'DZ')+'</td><td><b>'+esc([z.p1,z.typ==='EZ'?'':z.p2].filter(Boolean).join(', ')||'–')+'</b></td><td class="mu">'+esc(z.bem||'')+'</td></tr>';}).join('')+'</tbody></table></div></details>':'')+'</div>';}).join(''));
 if(RB&&opt.trip!=='hin')sec('rueck','Rückfahrt',await trip(RB,'r',true));
 /* Fahrerplan */
 if(opt.fp){var FPR=[];try{FPR=fpPdfRows().filter(function(r){return opt.trip==='both'||(opt.trip==='hin'?r.e[0]==='H':r.e[0]==='R');});}catch(e){}
  if(FPR.length)sec('fahrerplan','Fahrerplan','<div class="card tw"><table><thead><tr><th>Etappe</th><th>Strecke</th><th>Am Steuer</th></tr></thead><tbody>'+FPR.map(function(r){return '<tr><td><b>'+esc(r.e)+'</b><br><span class="mu small">'+esc(r.t)+'</span></td><td>'+esc(r.w)+'</td><td>'+esc(r.d)+'</td></tr>';}).join('')+'</tbody></table></div><p class="mu small">H = Hinfahrt, R = Rückfahrt</p>');}
 /* Infos */
 if(opt.info){var inf=(S.infos||[]).filter(function(x){return (x.titel||x.text)&&!(opt.noInfo||{})[x.id];});
  if(inf.length)sec('infos','Infos',inf.map(function(x){return '<div class="card"><h4 style="margin:2px 0 6px;font-size:19px">'+esc(x.titel||'Info')+'</h4>'+ixHtml(x.text).replace(/<svg[\s\S]*?<\/svg>/g,'')+'</div>';}).join(''));}
 /* Länderinfos mit Tempolimits */
 if(opt.li&&L.length){var LL=L.filter(function(k){return LI[k];});
  sec('laender','Länder und Tempolimits','<p class="mu small">Für deutsche Staatsangehörige, Stand Dezember 2026, ohne Gewähr.</p>'+LL.map(function(k){var x=LI[k];return '<div class="card"><b style="font-size:18px"><span class="licc">'+k+'</span> '+esc(x.n)+'</b><div class="nr">'+x.nr.map(function(n){return '<a'+(n[0]==='112'?' class="r"':'')+' href="tel:'+esc(n[0])+'"><b>'+esc(n[0])+'</b>'+esc(n[1])+'</a>';}).join('')+'</div>'
   +(x.warn?'<p class="warn"><b>Achtung:</b> '+esc(x.warn)+'</p>':'')+tpHtml(k).replace('<h4>','<h4 style="margin:12px 0 4px">')
   +'<p><b>Maut Pkw:</b> '+esc(x.pkw)+'<br><b>Maut Lkw und Bus:</b> '+esc(x.lkw)+'</p><ul>'+(x.hw||[]).map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul><p class="small"><b>Einreise:</b> '+esc(x.ein)+'<br><b>Führerschein:</b> '+esc(x.fs)+'</p>'
   +((x.l||[]).concat(x.g||[]).length?'<p class="small">'+(x.l||[]).concat(x.g||[]).map(function(l){return '<a href="'+esc(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+'</a>';}).join(' · ')+'</p>':'')+'</div>';}).join('')+'<p class="mu small">'+esc(TPSRC)+'</p>');}
 /* Sprachhilfe mit Originalschrift */
 if(opt.sp){(SPREG[regionOf()]||[]).forEach(function(k){var i=SPI[k];sec('sprache-'+k,'Sprachhilfe '+SPL[k].n,'<div class="card tw"><table class="sp"><tbody>'+SPP.map(function(p){var x=spSplit(p[i]);return '<tr><td>'+esc(p[1])+'</td><td>'+esc(x.t)+(x.tr?'<small>'+esc(x.tr)+'</small>':'')+'</td></tr>';}).join('')+'</tbody></table></div>');});}
 var now=new Date();
 return '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="color-scheme" content="light dark"><title>'+esc(title)+'</title><style>'+RBH_CSS+'</style></head><body>'
  +head+'<nav class="chips">'+nav.map(function(n){return '<a href="#'+n[0]+'">'+esc(n[1].replace(/^Sprachhilfe .*/,'Sprache').replace('Länder und Tempolimits','Länder'))+'</a>';}).join('')+'</nav><main>'+h.join('')+'</main>'
  +'<script>'+RBH_JS.replace('%KEY%',JSON.stringify('rbdone|'+title+'|'+(S.date||'')))+'</scr'+'ipt>'+'<footer>Stand '+esc(dfmt.format(now)+' '+tfmt.format(now))+' · Diese Datei funktioniert ohne Internet. Navigation und Links brauchen eine Verbindung.<br>Roadbook-Tool: Björn Schirmer · bjoern.schirmer@wpk-ggmbh.de · 0173-7600974</footer></body></html>';}

/* Teilen: Teilen-Menü des Handys (WhatsApp, E-Mail …), sonst Download */
function rbFileName(ext){return 'Roadbook-'+((regionOf()||S.name||'Konvoi')+(S.tour&&S.tour!=='*'?'-'+S.tour:'')).replace(/[^\wäöüÄÖÜß-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')+(S.date?'-'+S.date:'')+'.'+ext;}
async function rbDeliver(blob,fn,share){var file=null;try{file=new File([blob],fn,{type:blob.type});}catch(e){}
 if(share&&file&&navigator.canShare&&navigator.share){try{if(navigator.canShare({files:[file]})){await navigator.share({files:[file],title:fn.replace(/\.\w+$/,''),text:'Roadbook '+(tourLabel()||'')});return 'geteilt';}}catch(e){if(e&&e.name==='AbortError')return 'abgebrochen';}}
 var dl=typeof dlP!=='undefined'&&dlP?await dlP:null;if(dl){try{await dl.save({filename:fn,data:blob});return 'gespeichert';}catch(e){return 'abgebrochen';}}
 var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);return 'heruntergeladen';}
async function rbPrepMaps(){if(!mapsFailed){var to=new Promise(function(r){setTimeout(r,45000);});await Promise.race([ensureMaps()||Promise.resolve(),to]);if(mapQ)await Promise.race([mapQ,to]);}}
if(!I2.share)I2.share='M12 3v12M8 7l4-4 4 4M5 12v8h14v-8';
/* Web-Version als Link: verschlüsselt in Supabase, Schlüssel nur im Link. Gleicher Umfang = gleicher Link, neu teilen aktualisiert ihn. */
function rbB64(u){var s='',c=0x8000;for(var i=0;i<u.length;i+=c)s+=String.fromCharCode.apply(null,u.subarray(i,i+c));return btoa(s);}
function rbB64u(u){return rbB64(u).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function rbRand(n){var u=new Uint8Array(n);crypto.getRandomValues(u);return u;}
function rbLinks(){try{return JSON.parse(localStorage.getItem('roadbook-links')||'{}')||{};}catch(e){return {};}}
function rbLinksSave(L){try{localStorage.setItem('roadbook-links',JSON.stringify(L));}catch(e){}}
function rbLinkKey(){return (PDFO.kv?'kv|':'tour|')+(regionOf()||'')+'|'+(PDFO.kv?'':(S.tour||''))+'|'+String(S.date||'').slice(0,4);}
function rbLinkUrl(L){return new URL('rb.html',location.href.split('#')[0]).href+'#'+L.id+'.'+L.k;}
async function rbRpc(fn,args){if(!CFG.supabaseUrl||!CFG.supabaseAnonKey)throw new Error('Keine Datenbank eingerichtet.');
 var r=await fetch(CFG.supabaseUrl+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:CFG.supabaseAnonKey,Authorization:'Bearer '+CFG.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify(args)});
 if(!r.ok){var t='';try{t=(await r.json()).message||'';}catch(e){}throw new Error(/zu_gross/.test(t)?'Die Web-Version ist zu groß.':/zu_viele/.test(t)?'Gerade wurden sehr viele Links erstellt. Bitte in einer Stunde erneut versuchen.':/speicher_voll|archiv_voll/.test(t)?'Der gemeinsame Speicher ist gerade voll. Bitte später erneut versuchen oder die Tourleitung informieren.':'Hochladen fehlgeschlagen ('+r.status+').');}return r.json();}
function rbHex(u){return Array.prototype.map.call(u,function(x){return (x<16?'0':'')+x.toString(16);}).join('');}
function rbUnhex(h){var u=new Uint8Array(h.length/2);for(var i=0;i<u.length;i++)u[i]=parseInt(h.substr(i*2,2),16);return u;}
async function rbPublish(html){var L=rbLinks(),k=rbLinkKey(),cur=L[k];if(cur&&shareYear(cur.d)===shareYear(Date.now())&&cur.scope!==shareContext())throw Error('Andere oder ältere Mappe. Bestehende Freigabe zuerst widerrufen oder einen anderen Tourstand wählen.');if(!cur||shareYear(cur.d)!==shareYear(Date.now()))cur={t:rbB64u(rbRand(24))};cur.scope=shareContext();cur.paused=false;
 /* Schlüssel nur aus 0-9a-f: wird von WhatsApp, Mail und Messengern nicht abgeschnitten */
 if(!/^[0-9a-f]{64}$/.test(cur.k||''))cur.k=rbHex(rbRand(32));
 var key=await crypto.subtle.importKey('raw',rbUnhex(cur.k),'AES-GCM',false,['encrypt']),iv=rbRand(12),
  ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(html))),all=new Uint8Array(12+ct.length);all.set(iv,0);all.set(ct,12);
 var id=await rbRpc('rb_freigabe_speichern',{p_id:cur.id||null,p_token:cur.t,p_inhalt:'v1:'+rbB64(all)});
 cur.id=id;cur.d=new Date().toISOString();cur.lab=PDFO.kv?'Gesamtkonvoi '+regionOf():(tourLabel()||'Roadbook');L[k]=cur;rbLinksSave(L);return cur;}
function shareContext(){return C.konvoi?.id||'private'}
function shareYear(date){return new Date(date).toLocaleDateString('de-DE',{year:'numeric',timeZone:'Europe/Berlin'})}
function shareActive(cur){return !!cur&&cur.scope===shareContext()&&shareYear(cur.d)===shareYear(Date.now())&&!cur.paused}
async function rbRevoke(k=rbLinkKey()){
 const links=rbLinks(),cur=links[k];if(!cur||RBA.busy||!canEdit('bericht'))return false;
 cur.paused=true;rbLinksSave(links);
 try{
  if(await rbRpc('rb_freigabe_loeschen',{p_id:cur.id,p_token:cur.t})!==true)return false;
  const now=rbLinks();if(now[k]?.id!==cur.id)return false;
  delete now[k];rbLinksSave(now);
  try{localStorage.removeItem('rb-c-'+cur.id);if(JSON.parse(localStorage.getItem('rb-last'))?.id===cur.id)localStorage.removeItem('rb-last')}catch{}
  return !rbLinks()[k];
 }catch{return false}
}
async function rbCopy(t){try{await navigator.clipboard.writeText(t);return true;}catch(e){return false;}}
function rbLinkDraw(){var host=$('rbLinkBox');if(!host)return;var cur=rbLinks()[rbLinkKey()];
 host.innerHTML=cur?'<div class="rblink"><span class="stdot">'+i2('share')+'</span><span class="stt"><b class="stn">Link ist geteilt</b><span class="stm">Stand '+esc(new Date(cur.d).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'}))+'. Erneut „Web-Version teilen“ aktualisiert denselben Link. Online bis zum Jahreswechsel abrufbar. Offline-Kopien können bleiben.</span><span class="rblinkurl">'+esc(rbLinkUrl(cur))+'</span><span class="rblinkbtn"><button type="button" class="mini" id="rbLinkCopy">Link kopieren</button><button type="button" class="mini danger" id="rbLinkDel">Link widerrufen</button></span></span></div>':'';}
(function(){var b=$('btnPdf');if(!b||$('rbShare'))return;var d=document.createElement('div');d.className='rbshare';d.id='rbShare';
 d.innerHTML='<button type="button" class="wbtn" id="btnPdfShare">'+i2('share')+'PDF teilen</button><button type="button" class="wbtn" id="btnHtml">'+i2('share')+'Web-Version teilen (Link)</button>';
 b.after(d);var p=document.createElement('p');p.className='small mute';p.innerHTML='„Web-Version teilen“ schickt einen Link, der auf jedem Handy im Browser öffnet, auch aus WhatsApp heraus. Danach funktioniert das Roadbook dort auch ohne Internet. Der Inhalt liegt verschlüsselt auf dem Server, lesen kann ihn nur, wer den Link hat. <button type="button" class="linkbtn" id="btnHtmlFile">Web-Version stattdessen als Datei speichern</button>';d.after(p);
 var lb=document.createElement('div');lb.id='rbLinkBox';p.after(lb);rbLinkDraw();
 async function run(kind,btn){btn.disabled=true;pmsgOut(kind==='pdf'?'PDF wird erstellt …':'Web-Version wird erstellt …');
  try{await rbPrepMaps();
   if(kind==='link'){var html=await buildRoadbookHtml(pdfOpt());pmsgOut('Web-Version wird verschlüsselt hochgeladen …');var cur=await rbPublish(html),url=rbLinkUrl(cur),txt='Roadbook '+(cur.lab||'')+': ',done='';
    if(navigator.share){try{await navigator.share({title:'Roadbook '+(cur.lab||''),text:txt,url:url});done='geteilt';}catch(e){done=e&&e.name==='AbortError'?'bereit':'';}}
    if(!done){done=(await rbCopy(url))?'kopiert':'bereit';}
    rbLinkDraw();pmsgOut('<span class="ok">Link '+(done==='geteilt'?'geteilt':done==='kopiert'?'kopiert, in WhatsApp oder E-Mail einfügen':'erstellt')+'.</span> ('+Math.round(html.length/1024)+' KB)');}
   else{var blob=kind==='pdf'?new Blob([await buildPdf(pdfOpt())],{type:'application/pdf'}):new Blob([await buildRoadbookHtml(pdfOpt())],{type:'text/html'}),fn=rbFileName(kind==='pdf'?'pdf':'html'),r=await rbDeliver(blob,fn,kind==='pdf');
    pmsgOut(r==='abgebrochen'?'Teilen abgebrochen.':'<span class="ok">'+esc(fn)+' '+r+'.</span> ('+Math.round(blob.size/1024)+' KB)');}}
  catch(e){pmsgOut('Das hat nicht geklappt: '+esc(e.message||e),'err');}btn.disabled=false;}
 $('btnPdfShare').addEventListener('click',function(){run('pdf',this);});$('btnHtml').addEventListener('click',function(){run('link',this);});$('btnHtmlFile').addEventListener('click',function(){run('html',this);});
 document.addEventListener('click',async function(e){if(e.target.id==='rbLinkCopy'){var cur=rbLinks()[rbLinkKey()];if(cur){var ok=await rbCopy(rbLinkUrl(cur));toast(ok?'Link kopiert.':'Bitte den Link markieren und kopieren.');}}
  if(e.target.id==='rbLinkDel'){var bt=e.target;if(bt.dataset.sure!=='1'){bt.dataset.sure='1';bt.textContent='Wirklich widerrufen?';setTimeout(function(){bt.dataset.sure='';bt.textContent='Link widerrufen';},4000);return;}bt.disabled=true;const ok=await rbRevoke();rbLinkDraw();toast(ok?'Widerruf bestätigt. Offline-Kopien können bleiben.':'Widerruf nicht bestätigt. Bitte Verbindung prüfen und erneut versuchen.');}});})();

/* ===== Abschlussbericht für eine Tour, alle Touren eines Landes oder eine Auswahl; Päckchen-Übersicht ===== */
function brScope(){var b=S.bericht||{},m=b.scope||(bTourSel()?'tour':(tourSelL()?'sel':'land'));if(m==='tour'&&!bTourSel())m='land';if(m==='sel'&&!(b.stours||[]).length&&!tourSelL())m='land';return m;}
function brTours(){var m=brScope(),st=(S.bericht&&S.bericht.stours)||[];return m==='tour'?[S.tour]:m==='sel'?(st.length?st:tourSelL()||[]).slice():null;}
function brTourList(){var r=regionOf(),L=(typeof mfToursOf==='function'?mfToursOf(r):null)||(TOURS[r]||[]).slice();L=L.slice();(BRO.fz||fzRows)().forEach(function(x){if(x.o.tour&&L.indexOf(x.o.tour)<0)L.push(x.o.tour);});if(S.tour&&S.tour!=='*'&&L.indexOf(S.tour)<0)L.push(S.tour);return L;}
function brIn(t,T){T=T===undefined?brTours():T;return !T||!t||T.indexOf(t)>=0;}
function brScopeKey(){var m=brScope();return regionOf()+'|'+(m==='tour'?S.tour:m==='sel'?brTours().slice().sort().join('+'):'*');}
function brScopeLabel(){var m=brScope(),r=regionOf(),y=String(S.date||'').slice(0,4);if(m==='tour')return BRO.tl?BRO.tl():tourLabel();return (r||'Konvoi')+(y?' '+y:'')+' · '+(m==='land'?'alle Touren':brTours().join(', '));}
/* Für jeden Umfang ein eigener Bericht: Felder tauschen */
function brUmfKey(){var m=brScope();return m==='tour'?'t:'+S.tour:m==='land'?'land':'sel';}
function brHas(o){if(!o)return false;var t=function(L){return (L||[]).some(function(x){return x&&String(x.t||'').trim();});};return !!(String(o.fazit||'').trim()||String(o.vtext||'').trim()||String(o.otext||'').trim()||t(o.gut)||t(o.schlecht)||t(o.ideen)||(o.kontakte||[]).length||Object.keys(o.orga||{}).length||Object.keys(o.vnote||{}).some(function(k){return String(o.vnote[k]||'').trim();}));}
function brSwap(){var b=brNorm();if(!b.by||typeof b.by!=='object')b.by={};var k=brUmfKey(),ch=false,F=Object.keys(B0()),z=B0();
 if(!b.cur){b.cur=k;b.curAuto=!b.scope;ch=true;}
 else if(b.cur!==k){
  if(b.curAuto&&!b.by[k]){b.cur=k;b.curAuto=false;ch=true;}/* automatisch vergebener Stand: Daten bleiben beim aktuellen Umfang */
  else{var o={};F.forEach(function(f){o[f]=b[f];});b.by[b.cur]=o;var n=b.by[k]||z;F.forEach(function(f){b[f]=n[f]!=null?n[f]:z[f];});delete b.by[k];b.cur=k;b.curAuto=false;ch=true;}}
 /* Wiederherstellen: aktueller Bericht leer, aber ein anderer gespeicherter Stand hat Inhalt -> einmalig übernehmen (Kopie) */
 if(!b.recov||typeof b.recov!=='object')b.recov={};
 if(!brHas(b)&&!b.recov[k]){var keys=Object.keys(b.by).filter(function(x){return brHas(b.by[x]);});if(keys.length){var src=b.by[keys.indexOf('land')>=0?'land':keys[0]];F.forEach(function(f){if(src[f]!=null)b[f]=JSON.parse(JSON.stringify(src[f]));});b.recov[k]=1;ch=true;}}
 brNorm();return ch;}
/* Daten auf den Umfang beschränken (Fahrzeuge, Abgaben, Tank, Mitfahrer, Titel) */
var BRO={},BRD=0;
function brAbgTour(a,F){if(a.tour)return a.tour;if(a.lkw){var L=(F||fzRows)().find(function(x){return x.t==='lkw'&&lkwKey(x)===a.lkw;});if(L&&L.o.tour)return L.o.tour;}return bTourSel()?S.tour:'';}
function brOn(){if(BRD++)return;var T=brTours();BRO={fz:fzRows,ab:S.abgaben,tk:tkKeyOf,ld:loadedByCat,tl:tourLabel,rs:regionSub,mf:typeof fzTourPeople==='function'?fzTourPeople:null};
 var oF=BRO.fz;fzRows=function(){return oF().filter(function(x){return brIn(x.o.tour,T);});};
 S.abgaben=BRO.abF=BRO.ab.filter(function(a){return brIn(brAbgTour(a,oF),T);});
 tkKeyOf=function(x){var k=regionOf()+'|'+(x.o.tour||S.tour)+'#'+vehKey(x);return (S.tank||{})[k]?k:BRO.tk(x);};
 var oL=BRO.ld;loadedByCat=function(){if(T&&T.length===1&&T[0]===S.tour)return oL();var p=palAll();return sumObj(p)?p:S.bestand;};
 var lab=brScopeLabel();tourLabel=function(){return lab;};var r=regionOf();regionSub=function(){return brScope()==='tour'?BRO.rs():r+' – '+(T?T.join(', '):'alle Touren');};
 if(BRO.mf&&brScope()!=='tour')fzTourPeople=function(){var M=S.mf;if(!M||!M.p||!r)return [];return M.p.filter(function(p){return p.l===r&&p.st!=='offen'&&brIn(p.t,T);});};}
function brOff(){if(--BRD>0)return;if(BRD<0){BRD=0;return;}fzRows=BRO.fz;if(S.abgaben===BRO.abF)S.abgaben=BRO.ab;tkKeyOf=BRO.tk;loadedByCat=BRO.ld;tourLabel=BRO.tl;regionSub=BRO.rs;if(BRO.mf)fzTourPeople=BRO.mf;BRO={};if(typeof holdFlush==='function')setTimeout(holdFlush,0);}
function brWith(fn){brOn();try{return fn();}finally{brOff();}}
/* Päckchen der Tour(en) */
function brPkData(){var ld=loadedByCat()||{},ab={},F=BRO.fz||fzRows,T=brTours();S.abgaben.forEach(function(a){for(var k in a.pk||{})ab[k]=(ab[k]||0)+num(a.pk[k]);});
 var L=lkwList(),pal=0;L.forEach(function(x){var P=(S.paletten||{})[lkwKey(x)]||{};Object.keys(P).forEach(function(p){if(sumObj(P[p]&&P[p].pk||{}))pal++;});});
 var tours=[];if(brScope()!=='tour'){var TL=T||brTourList();TL.forEach(function(t){var lk=F().filter(function(x){return x.t==='lkw'&&x.o.tour===t;}),l=0,p=0,a=0;
   lk.forEach(function(x){var P=(S.paletten||{})[lkwKey(x)]||{};Object.keys(P).forEach(function(q){var s=sumObj(P[q]&&P[q].pk||{});if(s){l+=s;p++;}});});
   (BRO.ab||S.abgaben).forEach(function(g){if(brAbgTour(g,F)===t)a+=sumObj(g.pk||{});});if(l||a||lk.length)tours.push({t:t,lkw:lk.length,pal:p,ld:l,ab:a});});}
 var prev=null;try{var y=+(String(S.date||'').slice(0,4))||new Date().getFullYear(),k=brScopeKey();jvS().filter(function(r){return r.y<y&&r.cat&&(!r.k||r.k===k);}).sort(function(a,b){return b.y-a.y;}).slice(0,1).forEach(function(r){prev=r;});}catch(e){}
 return {ld:ld,ab:ab,nld:sumObj(ld),nab:sumObj(ab),lkw:L.length,pal:pal,tours:tours,prev:prev};}
function brPkHtml(){var d=brPkData();if(!d.nld&&!d.nab)return '<p class="small mute">Noch keine Ladeliste und keine Abgaben. Sobald Päckchen geladen sind, erscheint hier die Übersicht.</p>';
 var base=d.nld?d.ld:d.ab,tot=function(o,s,a){var n=0;SX.forEach(function(x){if(s&&x[0]!==s)return;AG.forEach(function(g){if(a&&g[0]!==a)return;n+=num(o[x[0]+g[0]]);});});return n;};
 var h='<div class="sum brpksum">'+[[brN(d.nld||d.nab),d.nld?'Päckchen geladen':'Päckchen verteilt'],[d.nld?brN(d.nab):'',d.nld?'verteilt ('+brPct(d.nab,d.nld)+' %)':''],[d.lkw||'',d.lkw===1?'Lkw':'Lkw'],[d.pal||'',d.pal===1?'Palette':'Paletten']].filter(function(x){return x[0];}).map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div>';
 h+='<div class="scroll"><table class="brpkt"><thead><tr><th></th>'+SX.map(function(x){return '<th><i class="sxd sx-'+x[0]+'"></i>'+x[1]+'</th>';}).join('')+'<th>Summe</th></tr></thead><tbody>'
  +AG.map(function(g){return '<tr><th>'+esc(g[1])+'</th>'+SX.map(function(x){var v=num(base[x[0]+g[0]]),a=num(d.ab[x[0]+g[0]]);return '<td><b>'+(v?brN(v):'–')+'</b>'+(d.nld&&a?'<small>'+brN(a)+' verteilt</small>':'')+'</td>';}).join('')+'<td><b>'+brN(tot(base,null,g[0]))+'</b></td></tr>';}).join('')
  +'<tr class="tot"><th>Summe</th>'+SX.map(function(x){return '<td><b>'+brN(tot(base,x[0]))+'</b></td>';}).join('')+'<td><b>'+brN(tot(base))+'</b></td></tr></tbody></table></div>';
 if(d.prev){var pc=d.prev.cat||{},pt=0;for(var k in pc)pt+=num(pc[k]);var diff=tot(base)-pt;h+='<p class="small">Vorjahr '+d.prev.y+': <b>'+brN(pt)+'</b> Päckchen ('+AG.map(function(g){var n=0;SX.forEach(function(x){n+=num(pc[x[0]+g[0]]);});return g[1].split(' ')[0]+' '+brN(n);}).join(', ')+'). '+(diff?'Das sind '+brN(Math.abs(diff))+(diff>0?' mehr':' weniger')+' als im Vorjahr.':'Genauso viele wie im Vorjahr.')+'</p>';}
 if(d.tours.length>1)h+='<h5 class="brpkh">Nach Touren</h5><div class="scroll"><table class="brpkt"><thead><tr><th>Tour</th><th>Lkw</th><th>Paletten</th><th>geladen</th><th>verteilt</th></tr></thead><tbody>'+d.tours.map(function(t){return '<tr><th>'+esc(t.t)+'</th><td>'+(t.lkw||'–')+'</td><td>'+(t.pal||'–')+'</td><td><b>'+(t.ld?brN(t.ld):'–')+'</b></td><td>'+(t.ab?brN(t.ab):'–')+'</td></tr>';}).join('')+'</tbody></table></div>';
 return h+'<p class="small mute">Wird mit „Jahr ins Archiv“ für den Vergleich im nächsten Jahr gespeichert.</p>';}
/* Jahresvergleich: je Umfang, mit Päckchen nach Art */
jvCur=function(){return brWith(function(){var d=brStatData(),p=brPkData(),y=+(String(S.date||'').slice(0,4))||new Date().getFullYear(),cat={},src=p.nld?p.ld:p.ab;for(var k in src)if(num(src[k]))cat[k]=num(src[k]);
 return {y:y,k:brScopeKey(),tour:tourLabel()||'',pk:Math.round(d.ab||d.ld||0),km:Math.round(d.km||0),fz:(d.fz.pkw||0)+(d.fz.lkw||0)+(d.fz.bus||0),mf:d.mf||d.pers||0,tage:d.tage||0,orte:d.orte.length,cat:cat,pal:p.pal,cur:true};});};
jvRows=function(){var c=jvCur(),L=jvS().filter(function(r){return r.y!==c.y&&(!r.k||r.k===c.k);}).map(function(r){return Object.assign({},r);});if(c.pk||c.km)L.push(c);return L.sort(function(a,b){return a.y-b.y;});};
jvSnap=function(){var c=jvCur();if(!c.pk&&!c.km)return false;if(!Array.isArray(S.archiv))S.archiv=[];var A=S.archiv,i=A.findIndex(function(r){return r.y===c.y&&(r.k||c.k)===c.k;});delete c.cur;if(i>=0)A[i]=c;else A.push(c);touch('archiv');return true;};
/* Ansicht: Umfang wählen, Päckchen-Übersicht einfügen */
var _brDrawS=drawBericht;
drawBericht=function(){var host=$('brbody');if(!host)return;if(brSwap())touch('bericht');['gut','schlecht','ideen'].forEach(function(l){var L=S.bericht[l];if(!Array.isArray(L))L=S.bericht[l]=[];for(var i=0;i<L.length;i++){var x=L[i];if(x==null||typeof x!=='object')L[i]=x={id:rid(),t:String(x==null?'':x)};if(!x.id)x.id=rid();if(typeof x.t!=='string')x.t=x.t==null?String(x.text||x.n||''):String(x.t);}if(!L.length)L.push({id:rid(),t:''});});brWith(function(){_brDrawS();});
 var hero=host.querySelector('.brhero');if(!hero)return;var m=brScope(),TL=brTourList(),r=regionOf();
 var ui=document.createElement('div');ui.className='brscope';
 ui.innerHTML='<div class="seg" role="group" aria-label="Bericht für">'+(bTourSel()?'<button type="button" data-brsc="tour" aria-pressed="'+(m==='tour')+'">Tour '+esc(S.tour)+'</button>':'')+'<button type="button" data-brsc="land" aria-pressed="'+(m==='land')+'">Alle Touren'+(r?' '+esc(r):'')+'</button>'+(TL.length>1?'<button type="button" data-brsc="sel" aria-pressed="'+(m==='sel')+'">Auswahl</button>':'')+'</div>'
  +((S.bericht.scope==='sel'||m==='sel')&&TL.length>1?'<div class="brsel">'+TL.map(function(t){return '<label class="chk"><input type="checkbox" data-brst="'+esc(t)+'"'+((S.bericht.stours||[]).indexOf(t)>=0?' checked':'')+'><span>'+esc(tourDisplay(t))+'</span></label>';}).join('')+'</div>':'')
  +'<p class="small mute">'+(m==='tour'?'Bericht nur für diese Tour.':m==='land'?'Ein gemeinsamer Bericht für alle Touren, Zahlen nach Touren aufgeteilt.':'Ein Bericht für die gewählten Touren.')+' Für jede Auswahl wird ein eigener Bericht gespeichert.</p>';
 hero.after(ui);
 var vert=$('br-vert'),sec=document.createElement('section');sec.className='brsec';sec.id='br-pk';sec.innerHTML=brSecHead('','gift','gdot','Päckchen auf der Tour','Was geladen war, nach Alter und Art. Für den Vergleich im nächsten Jahr.')+brWith(brPkHtml);if(vert)vert.before(sec);
 var nav=$('brnav');if(nav&&!nav.querySelector('[data-brgo="br-pk"]')){var b=document.createElement('button');b.type='button';b.dataset.brgo='br-pk';b.textContent='Päckchen';var v=nav.querySelector('[data-brgo="br-vert"]');if(v)v.before(b);else nav.appendChild(b);}};
var _brStatHtmlS=brStatHtml;brStatHtml=function(){return brWith(_brStatHtmlS);};
$('brbody').addEventListener('click',function(e){var b=e.target.closest('[data-brsc]');if(!b)return;e.stopPropagation();var v=b.dataset.brsc;S.bericht.scope=v;if(v==='sel'&&!(S.bericht.stours||[]).length)S.bericht.stours=bTourSel()?[S.tour]:brTourList().slice(0,2);touch('bericht');drawBericht();},true);
$('brbody').addEventListener('change',function(e){var t=e.target;if(t.dataset.brst==null)return;var L=(S.bericht.stours||[]).slice(),i=L.indexOf(t.dataset.brst);if(t.checked&&i<0)L.push(t.dataset.brst);if(!t.checked&&i>=0)L.splice(i,1);S.bericht.stours=L;S.bericht.scope='sel';touch('bericht');drawBericht();});
/* PDF: im Umfang erstellen, Päckchen-Übersicht als Grafik */
var _brPdfS=buildBerichtPdf;buildBerichtPdf=async function(){brSwap();brOn();try{return await _brPdfS.apply(this,arguments);}finally{brOff();}};
function brPkPdf(c){var d=brPkData();if(!d.nld&&!d.nab)return;var P0=c.P0,K=c.K,base=d.nld?d.ld:d.ab,cols=SX.length+1,lw=110,cw=(c.CW-lw)/cols,rh=30;
 var hgt=60+(AG.length+2)*rh+(d.prev?30:0)+(d.tours.length>1?40+d.tours.length*16:0);c.sec('Päckchen auf der Tour',c.acc,(d.nld?brN(d.nld)+' Päckchen geladen'+(d.nab?' · '+brN(d.nab)+' verteilt ('+brPct(d.nab,d.nld)+' %)':''):brN(d.nab)+' Päckchen verteilt')+(d.lkw?' · '+d.lkw+' Lkw':'')+(d.pal?' · '+d.pal+' Paletten':''),'gift',Math.min(hgt,420));
 var mx=0;AG.forEach(function(g){SX.forEach(function(x){mx=Math.max(mx,num(base[x[0]+g[0]]));});});mx=mx||1;
 var tot=function(s,a){var n=0;SX.forEach(function(x){if(s&&x[0]!==s)return;AG.forEach(function(g){if(a&&g[0]!==a)return;n+=num(base[x[0]+g[0]]);});});return n;};
 c.need(rh*(AG.length+2)+10);var y0=c.y;
 SX.forEach(function(x,i){var cx=c.MG+lw+i*cw+cw/2;c.page.drawCircle({x:cx-c.F.widthOfTextAtSize(wa(x[1]),8.5)/2-7,y:y0-9,size:3.5,color:hexRgb(P0,BRSX[x[0]])});K.ctr(x[1],cx+3,y0-12,8.5,true,c.mute);});K.ctr('Summe',c.MG+lw+SX.length*cw+cw/2,y0-12,8.5,true,c.mute);c.y=y0-20;
 AG.forEach(function(g){var yy=c.y;c.tx(g[1].split(' ')[0],c.MG,yy-13,10,true,c.ink);if(g[1].split(' ')[1])c.tx(g[1].split(' ')[1],c.MG,yy-24,7.5,false,c.mute);
  SX.forEach(function(x,i){var v=num(base[x[0]+g[0]]),a=num(d.ab[x[0]+g[0]]),bx=c.MG+lw+i*cw+3,col=hexRgb(P0,BRSX[x[0]]);K.rr(bx,yy-rh+3,cw-6,rh-5,5,c.soft);if(v)K.rr(bx,yy-rh+3,Math.max(6,(cw-6)*v/mx),rh-5,5,P0.rgb(0.86,0.93,0.9));
   c.page.drawRectangle({x:bx,y:yy-rh+3,width:3,height:rh-5,color:col});K.ctr(v?brN(v):'–',bx+(cw-6)/2,yy-14,11,true,c.ink);if(d.nld&&a)K.ctr(brN(a)+' verteilt',bx+(cw-6)/2,yy-23.5,6.5,false,c.mute);});
  K.ctr(brN(tot(null,g[0])),c.MG+lw+SX.length*cw+cw/2,yy-16,11,true,c.acc);c.y=yy-rh;});
 c.page.drawLine({start:{x:c.MG,y:c.y-1},end:{x:c.MG+c.CW,y:c.y-1},thickness:1,color:c.acc});var ys=c.y;c.tx('Summe',c.MG,ys-15,10,true,c.ink);SX.forEach(function(x,i){K.ctr(brN(tot(x[0])),c.MG+lw+i*cw+cw/2,ys-15,11,true,c.ink);});K.ctr(brN(tot()),c.MG+lw+SX.length*cw+cw/2,ys-15,12,true,c.acc);c.y=ys-26;
 /* Anteile als Balken */
 var T0=tot()||1,bx0=c.MG,bw=c.CW;c.need(24);SX.forEach(function(x){var w=bw*tot(x[0])/T0;if(w>0){c.page.drawRectangle({x:bx0,y:c.y-10,width:w,height:10,color:hexRgb(P0,BRSX[x[0]])});if(w>60)c.tx(x[1]+' '+brPct(tot(x[0]),T0)+' %',bx0+5,c.y-8,7,true,K.W);bx0+=w;}});c.y-=20;
 if(d.prev){var pc=d.prev.cat||{},pt=0;for(var k in pc)pt+=num(pc[k]);var df=tot()-pt;K.lines('Vorjahr '+d.prev.y+': '+brN(pt)+' Päckchen ('+AG.map(function(g){var n=0;SX.forEach(function(x){n+=num(pc[x[0]+g[0]]);});return g[1].split(' ')[0]+' '+brN(n);}).join(', ')+'). '+(df?brN(Math.abs(df))+(df>0?' mehr':' weniger')+' als im Vorjahr.':'Genauso viele wie im Vorjahr.'),c.MG,c.CW,9,false,c.ink,null,13);c.y-=4;}
 if(d.tours.length>1){K.sub('Nach Touren');var tc=[{t:'Tour',w:180},{t:'Lkw',w:70},{t:'Paletten',w:80},{t:'geladen',w:90},{t:'verteilt',w:c.CW-420}];c.need(24);c.page.drawRectangle({x:c.MG,y:c.y-18,width:c.CW,height:18,color:c.soft});var xx=c.MG;tc.forEach(function(t){c.tx(t.t,xx+5,c.y-12.5,8,true,c.mute);xx+=t.w;});c.y-=22;
  d.tours.forEach(function(t){c.need(16);var v=[t.t,t.lkw||'–',t.pal||'–',t.ld?brN(t.ld):'–',t.ab?brN(t.ab):'–'],x2=c.MG;v.forEach(function(s,i){c.tx(String(s),x2+5,c.y-10,9.5,i===0||i===3,c.ink);x2+=tc[i].w;});c.y-=15;c.page.drawLine({start:{x:c.MG,y:c.y+2},end:{x:c.MG+c.CW,y:c.y+2},thickness:0.4,color:c.lineC});});c.y-=6;}
 c.y-=4;}

/* ===== Ortsnamen für Koordinaten-Stopps (Stadt, Land) per OpenStreetMap Nominatim ===== */
var NOMR='https://nominatim.openstreetmap.org/reverse',GEOQ=[],GEOBUSY=false,GEOC={},GEOT=null,GEOERR='';
try{GEOC=JSON.parse(localStorage.getItem('roadbook-geo')||'{}')||{};}catch(e){}
function geoK(lat,lon){return (+lat).toFixed(3)+','+(+lon).toFixed(3);}
function geoIsPt(n){return !n||/^Punkt\s*-?\d/.test(String(n));}
function geoNeed(o){return o&&o.lat!=null&&o.geo!==geoK(o.lat,o.lon);}
function geoApply(o,g){o.place=g.p||'';o.land=g.l||'';o.cc=g.c||'';o.geo=geoK(o.lat,o.lon);if(g.p&&geoIsPt(o.name)){if(!o.addr&&o.lat!=null)o.addr=(+o.lat).toFixed(5)+', '+(+o.lon).toFixed(5);o.name=g.p+(g.l?', '+g.l:'');}}
var _dsGeo=drawStations;drawStations=function(){_dsGeo.apply(this,arguments);geoSoon(600);geoStatus();};
function geoObjs(){var L=[],add=function(o,sec){if(o)L.push({o:o,sec:sec});};add(S.start,'strecke');(S.vias||[]).forEach(function(v){add(v,'strecke');});add(S.ziel,'strecke');
 if(S.rueck){add(S.rueck.start,'rueck');(S.rueck.vias||[]).forEach(function(v){add(v,'rueck');});add(S.rueck.ziel,'rueck');}return L;}
function geoScan(){if(typeof KVON!=='undefined'&&KVON)return;if(C.konvoi&&C.role!=='planer')return;var ch={};
 geoObjs().forEach(function(x){if(x.o&&x.o.lat==null){var m=/^Punkt\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/.exec(x.o.name||'');if(m){x.o.lat=+m[1];x.o.lon=+m[2];ch[x.sec]=1;}}if(!geoNeed(x.o))return;var g=GEOC[geoK(x.o.lat,x.o.lon)];if(g){geoApply(x.o,g);ch[x.sec]=1;}else if(!GEOQ.some(function(q){return q.o===x.o;}))GEOQ.push(x);});
 var s=Object.keys(ch);if(s.length){touch.apply(null,s);geoRedraw();}if(GEOQ.length){geoRun();geoStatus();}}
function geoRedraw(){try{renderRoadbookSoon();}catch(e){}try{drawStations();}catch(e){}}
async function geoRun(){if(GEOBUSY)return;GEOBUSY=true;var ch={};
 while(GEOQ.length){var x=GEOQ.shift(),o=x.o;if(!geoNeed(o))continue;var k=geoK(o.lat,o.lon);if(GEOC[k]){geoApply(o,GEOC[k]);ch[x.sec]=1;continue;}
  try{var g=null;try{var r=await fetch(NOMR+'?format=jsonv2&zoom=10&addressdetails=1&accept-language=de&lat='+(+o.lat).toFixed(5)+'&lon='+(+o.lon).toFixed(5));if(!r.ok)throw new Error('Nominatim '+r.status);var j=await r.json(),a=j.address||{};
   g={p:a.city||a.town||a.village||a.municipality||a.hamlet||a.suburb||a.county||a.state||'',l:a.country||'',c:String(a.country_code||'').toUpperCase()};}
   catch(e1){var r2=await fetch('https://photon.komoot.io/reverse?lang=de&lat='+(+o.lat).toFixed(5)+'&lon='+(+o.lon).toFixed(5));if(!r2.ok)throw e1;var f=((await r2.json()).features||[])[0],pp=f&&f.properties||{};g={p:pp.city||pp.town||pp.village||pp.district||pp.county||pp.state||'',l:pp.country||'',c:String(pp.countrycode||'').toUpperCase()};}
   if(!g.p&&!g.l)throw new Error('kein Ort gefunden');GEOERR='';
   GEOC[k]=g;try{localStorage.setItem('roadbook-geo',JSON.stringify(GEOC));}catch(e){}if(geoNeed(o)){geoApply(o,g);ch[x.sec]=1;}}
  catch(e){GEOERR=String(e&&e.message||e);console.warn('Ortsnamen:',GEOERR);GEOQ=[];break;}
  await new Promise(function(res){setTimeout(res,1100);});}
 GEOBUSY=false;geoStatus();var s=Object.keys(ch);if(s.length&&!(typeof KVON!=='undefined'&&KVON)){touch.apply(null,s);geoRedraw();}}
var _stNameG=stName;stName=function(s){var o=s&&s.o||{};if(o.place&&geoIsPt(o.name))return o.place+(o.land?', '+o.land:'');return _stNameG(s);};
function geoSoon(ms){if(GEOT)return;GEOT=setTimeout(function(){GEOT=null;try{geoScan();}catch(e){console.warn('Ortsnamen',e);}},ms||1200);}
var _rbGeo=renderRoadbook;renderRoadbook=function(){_rbGeo.apply(this,arguments);geoSoon();};

/* ===== Gesamtkonvoi: gemeinsame Hin- und Rückfahrt aller Touren eines Landes ===== */
SECT.konvoi.push('kv');
var KVCC={'Bulgarien':'BG','Rumänien Ost':'RO','Rumänien West':'RO','Moldawien':'MD','Albanien':'AL'},KVON=false,KVPEND=false;
function kvS(){if(!S.kv||typeof S.kv!=='object')S.kv={};return S.kv;}
/* Ende der gemeinsamen Hinfahrt: gewählter Stopp, sonst letzter Stopp vor dem Zielland, sonst der Stopp vor dem Ziel */
function kvHinIdx(){var V=S.vias||[],k=kvS().hin;if(k==='ziel')return -1;if(k){var i=V.findIndex(function(v){return v.id===k;});if(i>=0)return i;}
 var cc=KVCC[regionOf()],f=V.findIndex(function(v){return cc&&v.cc===cc;});if(cc&&S.ziel&&S.ziel.cc&&f<0&&S.ziel.cc===cc)f=V.length;
 var cand=f>0?f-1:V.length-1;while(cand>=0&&V[cand].type==='hinweis')cand--;return cand;}
function kvRkIdx(){var R=S.rueck;if(!R)return -1;var V=R.vias||[],k=kvS().rk;if(k==='start')return -1;if(k){var i=V.findIndex(function(v){return v.id===k;});if(i>=0)return i;}
 var cc=KVCC[regionOf()],f=V.findIndex(function(v){return cc&&v.cc&&v.cc!==cc&&v.type!=='hinweis';});if(f>=0)return f;var g=V.findIndex(function(v){return v.type!=='hinweis';});return g;}
function kvMode(){var v=PDFO.kv;return v===true?'land':(v==='land'||v==='sel'?v:'');}
function kvAllTours(){var r=regionOf(),L=(typeof mfToursOf==='function'&&S.mf?mfToursOf(r):(TOURS[r]||[])).slice();if(S.tour&&S.tour!=='*'&&L.indexOf(S.tour)<0)L.unshift(S.tour);return L.filter(function(t){return t&&t!=='*';});}
function kvTours(){var L=kvAllTours();if(kvMode()==='sel'){var sel=PDFO.kvSel||[];L=L.filter(function(t){return sel.indexOf(t)>=0;});}return L;}
/* Strecke auf den gemeinsamen Teil kürzen */
function kvCut(base){var X=Object.assign({},base),hi=kvHinIdx(),V=base.vias||[];
 if(hi>=0&&hi<V.length){X.vias=V.slice(0,hi);X.ziel=Object.assign({},V[hi]);X.legKm=(base.legKm||[]).slice(0,hi+1);}
 if(base.rueck){var R=Object.assign({},base.rueck),ri=kvRkIdx(),RV=R.vias||[];if(ri>=0&&ri<RV.length){R.start=Object.assign({},RV[ri]);R.vias=RV.slice(ri+1);R.legKm=(R.legKm||[]).slice(ri+1);R.startOwn=true;}X.rueck=R;}
 return X;}
/* Schlüssel der gekürzten Strecke -> Schlüssel der eigenen, vollen Strecke */
function kvTrans(){var V=S.vias||[],hi=kvHinIdx(),RV=S.rueck&&S.rueck.vias||[],ri=kvRkIdx(),m={};if(hi>=0&&hi<V.length)m['ziel']='v'+V[hi].id;if(ri>=0&&ri<RV.length)m['rstart']='rv'+RV[ri].id;return function(k){return m[k]||k;};}
function kvVehLab(x,t){return t+' · '+(x.o.ruf||x.lab);}
/* Fahrzeuge, Besatzung, Fahrerplan und Tourleitung aller Touren des Landes */
function kvCollect(){var orig=S,r=regionOf(),own=S.tour,tr=kvTrans(),out={veh:[],fp:{},tl:[],tours:[]},cutBase=kvCut(orig);
 var ownPL=null;try{FPC=null;ownPL=fpPlan();}catch(e){}
 var addFp=function(PL,map,t,stagesKv){stagesKv.forEach(function(s){PL.veh.forEach(function(v){var key=map(s);var st=PL.stages.find(function(z){return z.fromKey===key.from&&z.trip===s.trip;});var d=st?v.plan[st.key]:'';if(d)(out.fp[s.fromKey]=out.fp[s.fromKey]||[]).push(kvVehLab(v.x,t)+': '+d);});});};
 /* Etappen der gekürzten Strecke */
 var stKv=[];S=cutBase;try{FPC=null;stKv=fpStages();}catch(e){}S=orig;
 kvTours().forEach(function(t){var V=[],PL=null;
  if(t===own){V=fzRows().filter(filledFz);if(ownPL)addFp(ownPL,function(s){return {from:tr(s.fromKey)};},t,stKv);}
  else if(S.mf){var X=Object.assign({},cutBase,{fz:{pkw:[],lkw:[],bus:[]},pkw:'0',lkw:'0',bus:'0',ohneFz:[],fplan:{},kontakte:(orig.kontakte||[]).map(function(k){return Object.assign({},k);}),beitrList:(orig.beitrList||[]).slice(),teams:[]});
   S=X;try{mfApply(r,t);V=fzRows().filter(filledFz);FPC=null;PL=fpPlan();addFp(PL,function(s){return {from:s.fromKey};},t,stKv);}catch(e){console.warn(e);}finally{S=orig;FPC=null;}}
  V.forEach(function(x){out.veh.push({t:x.t,tour:t,ruf:kvVehLab(x,t),kz:x.o.kz||'',leiter:x.o.leiter||'',crew:x.o.crew||''});});
  if(S.mf&&S.mf.p)S.mf.p.filter(function(p){return p.l===r&&p.t===t&&p.st!=='offen'&&mfKind(p.f)==='tl'&&p.tel;}).forEach(function(p){out.tl.push({rolle:'Tourleitung '+t,name:p.n,tel:telIntl(p.tel,CC[p.cc]||'49')});});
  if(V.length)out.tours.push(t);});
 out.stages=stKv;return out;}
function kvState(D){var X=kvCut(S),cnt={pkw:0,lkw:0,bus:0},fz={pkw:[],lkw:[],bus:[]};
 D.veh.forEach(function(v){fz[v.t].push({ruf:v.ruf,kz:v.kz,leiter:v.leiter,crew:v.crew,team:'',tour:v.tour});cnt[v.t]++;});
 var ks=[],seen={},add=function(k){var n=String(k.name||'').trim();if(n&&seen[n.toLowerCase()])return;if(n)seen[n.toLowerCase()]=1;ks.push(k);};
 (S.kontakte||[]).filter(function(k){return kKind(k)==='leitung'||kKind(k)==='notruf';}).forEach(add);(KLEITUNG||[]).forEach(function(k){add({rolle:k[0],name:k[1],tel:k[2]});});
 (KTOUR[regionOf()]||[]).forEach(function(k){add({rolle:'Ansprechpartner Tour '+regionOf(),name:k[0],tel:k[1]});});D.tl.forEach(add);
 if(!ks.some(function(k){return kKind(k)==='notruf';}))ks.push({rolle:'Notruf (rund um die Uhr)',name:'Europaweiter Notruf',tel:'112'});
 return Object.assign(X,{fz:fz,pkw:String(cnt.pkw),lkw:String(cnt.lkw),bus:String(cnt.bus),ohneFz:[],teams:[],teamRoutes:{},unterkuenfte:[],kontakte:ks,tour:'*',fplan:{}});}
function kvLabel(){var y=String(S.date||'').slice(0,4);return (regionOf()||'Konvoi')+(y?' '+y:'')+' · '+(kvMode()==='sel'?kvTours().join(', '):'Gesamtkonvoi');}
/* Speichern sperren, solange der Gesamtkonvoi-Stand aktiv ist */
var _kvSave=saveLocal;saveLocal=function(){if(KVON){KVPEND=true;return;}return _kvSave.apply(this,arguments);};
var _kvCache=saveCache;saveCache=function(){if(KVON){KVPEND=true;return;}return _kvCache.apply(this,arguments);};
var _kvFlush=flush;flush=async function(){if(KVON){KVPEND=true;return;}return _kvFlush.apply(this,arguments);};
var _kvTouch=touch;touch=function(){if(KVON){KVPEND=true;return;}return _kvTouch.apply(this,arguments);};
async function kvRun(fn){var orig=S,D=kvCollect(),X=kvState(D),o={tl:tourLabel,rs:regionSub,ff:fpFrom,fr:fpPdfRows},lab=kvLabel(),r=regionOf();
 var rows=D.stages.map(function(s){return {e:(s.trip==='rueck'?'R':'H')+s.n,w:s.from+' > '+s.to,t:stamp(s.dep),d:(D.fp[s.fromKey]||[]).join(', '),trip:s.trip};}).filter(function(x){return x.d;});
 KVON=true;S=X;tourLabel=function(){return lab;};var rsub=r+' · '+(kvMode()==='sel'?kvTours().join(', '):'Gesamtkonvoi');regionSub=function(){return rsub;};fpFrom=function(k){return D.fp[k]||[];};fpPdfRows=function(){return rows;};
 try{try{await rbPrepMaps();}catch(e){}return await fn(D);}
 finally{S=orig;tourLabel=o.tl;regionSub=o.rs;fpFrom=o.ff;fpPdfRows=o.fr;KVON=false;FPC=null;if(KVPEND){KVPEND=false;try{_kvSave();}catch(e){}}try{renderRoadbook();}catch(e){}setTimeout(holdFlush,0);}}
/* Export: Umschalter Meine Tour / Gesamtkonvoi */
var _kvPdf=buildPdf;buildPdf=async function(opt){if(!PDFO.kv||KVON)return _kvPdf.apply(this,arguments);var a=arguments;return kvRun(function(){return _kvPdf.apply(null,a);});};
var _kvHtml=buildRoadbookHtml;buildRoadbookHtml=async function(opt){if(!PDFO.kv||KVON)return _kvHtml.apply(this,arguments);var a=arguments;return kvRun(function(){return _kvHtml.apply(null,a);});};
var _kvOpt=pdfOpt;pdfOpt=function(){var o=_kvOpt();if(PDFO.kv){o.tank=false;}return o;};
var _kvName=rbFileName;rbFileName=function(ext){return PDFO.kv?('Roadbook-'+(kvMode()==='sel'?kvTours().join('-'):'Gesamtkonvoi')+'-'+(regionOf()||'Konvoi')+(S.date?'-'+S.date.slice(0,4):'')).replace(/[^\wäöüÄÖÜß-]+/g,'-')+'.'+ext:_kvName(ext);};
function kvStopOpts(V,sel,first){return first+V.map(function(v){return v.type==='hinweis'?'':'<option value="'+esc(v.id)+'"'+(v.id===sel?' selected':'')+'>'+esc(stName({k:'via',o:v}))+(v.cc?' ('+esc(v.cc)+')':'')+'</option>';}).join('');}
function kvDraw(){var host=$('kvbox');if(!host){var t=$('pdfTrip');if(!t)return;host=document.createElement('div');host.id='kvbox';var h3=t.previousElementSibling;(h3||t).before(host);}
 var m=kvMode(),TL=kvAllTours(),r=regionOf(),own=S.tour&&S.tour!=='*'?S.tour:'';
 if(!r){host.innerHTML='';return;}
 var h='<h3 class="rbh2">Für wen?</h3><div class="brscope"><div class="seg" role="group" aria-label="Roadbook für"><button type="button" data-kv="" aria-pressed="'+(!m)+'">'+(own?'Tour '+esc(own):'Meine Tour')+'</button><button type="button" data-kv="land" aria-pressed="'+(m==='land')+'">Alle Touren '+esc(r)+'</button>'+(TL.length>1?'<button type="button" data-kv="sel" aria-pressed="'+(m==='sel')+'">Auswahl</button>':'')+'</div>'
  +(m==='sel'?'<div class="brsel">'+TL.map(function(t){return '<label class="chk"><input type="checkbox" data-kvt="'+esc(t)+'"'+((PDFO.kvSel||[]).indexOf(t)>=0?' checked':'')+'><span>'+esc(tourDisplay(t))+'</span></label>';}).join('')+'</div>':'')
  +'<p class="small mute">'+(!m?'Das Roadbook deiner Tour mit allen Etappen, Übernachtungen und Infos.':'Nur die gemeinsame An- und Abreise '+(m==='land'?'aller Touren':'der gewählten Touren')+': Etappen, Fahrzeuge mit Besatzung, Fahrerplan und Tourleitungen. Übernachtungen, Zimmer, Ladeliste und die Planung vor Ort sind nicht dabei.')+'</p></div>';
 if(m){var V=S.vias||[],hi=kvHinIdx(),RV=S.rueck&&S.rueck.vias||[],ri=kvRkIdx(),k=kvS();
  h+='<div class="kvcfg"><div class="g2"><div><label for="kvHin">Gemeinsame Hinfahrt bis</label><select id="kvHin">'+kvStopOpts(V,'','<option value="">Automatisch'+(hi>=0?': '+esc(stName({k:'via',o:V[hi]})):'')+'</option><option value="ziel"'+(k.hin==='ziel'?' selected':'')+'>bis zum Ziel</option>')+'</select></div>'
   +(rueckOn()?'<div><label for="kvRk">Gemeinsame Rückfahrt ab</label><select id="kvRk">'+kvStopOpts(RV,'','<option value="">Automatisch'+(ri>=0?': '+esc(stName({k:'via',o:RV[ri]})):'')+'</option><option value="start"'+(k.rk==='start'?' selected':'')+'>ab dem Start der Rückfahrt</option>')+'</select></div>':'')+'</div>'
   +(S.mf&&TL.length>1?'':'<p class="small warn">Für die Fahrzeuge der anderen Touren wird die Mitfahrer- und Fahrzeugliste aller Touren gebraucht (Planung › Mitfahrer).</p>')+(m==='sel'&&!kvTours().length?'<p class="small warn">Bitte mindestens eine Tour ankreuzen.</p>':'')+'</div>';}
 host.innerHTML=h;var sh=$('kvHin'),sr=$('kvRk');if(m){var kk=kvS();if(sh&&kk.hin&&kk.hin!=='ziel')sh.value=kk.hin;if(sr&&kk.rk&&kk.rk!=='start')sr.value=kk.rk;}}
document.addEventListener('change',function(e){var t=e.target;if(t.dataset&&t.dataset.kvt!=null&&t.closest('#kvbox')){var L=(PDFO.kvSel||[]).slice(),i=L.indexOf(t.dataset.kvt);if(t.checked&&i<0)L.push(t.dataset.kvt);if(!t.checked&&i>=0)L.splice(i,1);PDFO.kvSel=L;pdfSave();kvDraw();try{rbLinkDraw();}catch(x){}}});
document.addEventListener('click',function(e){var b=e.target.closest('#kvbox [data-kv]');if(!b)return;var v=b.dataset.kv;PDFO.kv=v||false;if(v==='sel'&&!(PDFO.kvSel||[]).length)PDFO.kvSel=S.tour&&S.tour!=='*'?[S.tour]:[];pdfSave();kvDraw();try{rbLinkDraw();}catch(x){}try{pdfDrawOpts();}catch(x){}});
document.addEventListener('change',function(e){var t=e.target;if(t.id!=='kvHin'&&t.id!=='kvRk')return;var k=kvS();if(t.id==='kvHin')k.hin=t.value;else k.rk=t.value;touch('konvoi');kvDraw();});
var _kvXo=xOpen;xOpen=function(pid){_kvXo.apply(this,arguments);if(pid==='pdf')try{kvDraw();}catch(e){}};

/* Ortsnamen auch ohne Neuzeichnen regelmäßig nachtragen */
setTimeout(function(){try{geoScan();}catch(e){}},4000);setInterval(function(){try{if(!document.hidden)geoScan();}catch(e){}},45000);

/* Hinweis in „Strecke und Stopps“, solange Ortsnamen fehlen */
function geoStatus(){try{var host=document.querySelector('#stations')||document.querySelector('.stlist');var n=geoObjs().filter(function(x){return geoIsPt(x.o.name)&&x.o.lat!=null;}).length,el=$('geostat');
 if(!n){if(el)el.remove();return;}if(!host)return;if(!el){el=document.createElement('p');el.id='geostat';el.className='small mute';host.before(el);}
 el.textContent=GEOBUSY||GEOQ.length?'Ortsnamen werden bei OpenStreetMap nachgeschlagen … ('+n+' offen)':GEOERR?'Ortsnamen konnten nicht nachgeschlagen werden ('+GEOERR+'). Neuer Versuch in Kürze.':'Ortsnamen für '+n+' Stopps werden gleich nachgeschlagen.';}catch(e){}}

/* Fremde Änderungen zurückhalten, solange der Export mit verändertem Stand läuft, danach nachholen */
var HOLDQ=[];function holdOn(){return KVON||(typeof BRD!=='undefined'&&BRD>0);}
var _hRC=remoteChange;remoteChange=function(row){if(holdOn()){HOLDQ.push(['r',row]);return;}return _hRC.apply(this,arguments);};
var _hRS=reloadSection;reloadSection=async function(sec){if(holdOn()){HOLDQ.push(['s',sec]);return;}return _hRS.apply(this,arguments);};
function holdFlush(){if(holdOn()||!HOLDQ.length)return;var q=HOLDQ;HOLDQ=[];q.forEach(function(x){try{if(x[0]==='r')remoteChange(x[1]);else reloadSection(x[1]);}catch(e){}});}

/* ===== Planung: eine Tour, alle Touren oder eine Auswahl mehrerer Touren (wie im Abschlussbericht) ===== */
var TSF='';
function tsMode(){if(S.tour==='*')return tourSelL()||TSF==='sel'?'sel':'all';return TSF==='sel'?'sel':'one';}
function tsApply(v,keep){var el=$('tour');if(!el)return;el._keepSel=!!keep;el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}));}
function tsDraw(){var el=$('tour');if(!el)return;var col=el.parentNode,row=col.parentNode,host=$('tsbox');if(!host){host=document.createElement('div');host.id='tsbox';row.after(host);}
 var r=regionOf();if(!r){host.innerHTML='';col.hidden=false;return;}var T=mfTours(),m=tsMode(),L=tourSelL()||[];
 col.hidden=m!=='one';
 host.innerHTML='<div class="brscope tsscope"><div class="seg" role="group" aria-label="Planung für"><button type="button" data-ts="one" aria-pressed="'+(m==='one')+'">Eine Tour</button><button type="button" data-ts="all" aria-pressed="'+(m==='all')+'">Alle Touren '+esc(r)+'</button>'+(T.length>1?'<button type="button" data-ts="sel" aria-pressed="'+(m==='sel')+'">Auswahl</button>':'')+'</div>'
  +(m==='sel'?'<div class="brsel">'+T.map(function(t){return '<label class="chk"><input type="checkbox" data-tst="'+esc(t)+'"'+(L.indexOf(t)>=0?' checked':'')+'><span>'+esc(tourDisplay(t))+'</span></label>';}).join('')+'</div>':'')
  +'<p class="small mute">'+(m==='one'?'Planung für eine Tour. Wähle sie oben aus.':m==='all'?'Gemeinsame Planung für alle Touren des Landes: Fahrzeuge, Besatzungen und Mitfahrer aller Touren.':(L.length?'Gemeinsame Planung für '+esc(L.join(', '))+'.':'Kreuze die Touren an, die du gemeinsam planst.'))+' Abrechnung und Abschlussbericht übernehmen diese Auswahl als Voreinstellung.</p></div>';}
var _tsDTS=drawTourSel;drawTourSel=function(){_tsDTS.apply(this,arguments);try{tsDraw();}catch(e){}};
document.addEventListener('click',function(e){var b=e.target.closest('#tsbox [data-ts]');if(!b)return;var v=b.dataset.ts;
 if(v==='one'){TSF='';var prev=(tourSelL()||[])[0];S.tourSel=[];if(S.tour==='*'){var T=mfTours();tsApply(prev||T[0]||'');}else tsDraw();}
 else if(v==='all'){TSF='';S.tourSel=[];tsApply('*',true);}
 else{TSF='sel';S.tourSel=S.tour&&S.tour!=='*'?[S.tour]:(tourSelL()||[]).slice();if(S.tourSel.length)tsApply('*',true);else tsDraw();}});
document.addEventListener('change',function(e){var t=e.target;if(!t.dataset||t.dataset.tst==null||!t.closest('#tsbox'))return;var L=(S.tourSel||[]).slice(),i=L.indexOf(t.dataset.tst);if(t.checked&&i<0)L.push(t.dataset.tst);if(!t.checked&&i>=0)L.splice(i,1);
 var T=mfTours();L.sort(function(a,b){return T.indexOf(a)-T.indexOf(b);});S.tourSel=L;TSF='sel';if(L.length)tsApply('*',true);else{touch('konvoi');tsDraw();}});

/* ===== Abschlussbericht: Anlagen Tankprotokoll, Belegliste, Belege; Vorschau der Belegliste ===== */
var ABLP=0,ABNOB=false,BROPT={};try{BROPT=JSON.parse(localStorage.getItem('roadbook-bropt')||'{}')||{};}catch(e){}
function broSave(){try{localStorage.setItem('roadbook-bropt',JSON.stringify(BROPT));}catch(e){}}
function brTankRows(){var out=[];fzRows().forEach(function(x){var t=(S.tank||{})[tkKeyOf(x)];if(tankHas(t))out.push({x:x,t:t});});return out;}
function brAlgInfo(){var T=0;try{brWith(function(){brTankRows().forEach(function(v){T+=(v.t.rows||[]).length;});});}catch(e){}var L=abAll(),sum=abTotals();return {tank:T,pos:L.length,sum:sum,bel:(ab.belege||[]).length};}
function brListPrev(){var L=abAll(),t=abTotals();if(!L.length)return '<p class="small mute">Noch keine Positionen in der Abrechnung.</p>';
 return '<div class="scroll"><table class="brpkt brlp"><thead><tr><th>Nr.</th><th>Datum</th><th>Art</th><th>Bezeichnung</th><th>Betrag</th><th>in Euro</th></tr></thead><tbody>'
  +L.map(function(r,i){var e=abEur(r);return '<tr><td>'+(i+1)+'</td><td>'+esc(dde(r.datum)||'–')+'</td><td>'+esc(r.art||'')+'</td><td class="l">'+esc(r.bez||'')+(r.auto?' <span class="mute">(automatisch)</span>':'')+'</td><td class="r">'+(r.betrag!==''&&r.betrag!=null?esc(String(r.betrag).replace('.',','))+' '+esc(curOf(r)):'–')+'</td><td class="r"><b>'+eurf(e)+'</b></td></tr>';}).join('')
  +'</tbody></table></div><div class="sum brlpsum"><div><b>'+eurf(t.sum)+'</b><span>Summe</span></div>'+(t.vor?'<div><b>'+eurf(t.vor)+'</b><span>Vorschuss</span></div>':'')+'<div><b>'+eurf(t.aus)+'</b><span>'+(t.aus<0?'Rückzahlung':'Auszahlung')+'</span></div><div><b>'+(ab.belege||[]).length+'</b><span>Belege</span></div></div>'
  +'<p class="small mute">So erscheint die Belegliste (Auslagenerstattung) als Anlage. Ändern kannst du sie unter Abrechnung.</p>';}
function brAlgDraw(){var sec=$('br-exp');if(!sec)return;var btn=$('brPdf');if(!btn)return;var box=$('bralg');if(!box){box=document.createElement('div');box.id='bralg';btn.before(box);}
 var I=brAlgInfo(),o=BROPT;
 var row=function(k,t,sub,dis){return '<label class="chk bralgo'+(dis?' dis':'')+'"><input type="checkbox" data-bra="'+k+'"'+(o[k]&&!dis?' checked':'')+(dis?' disabled':'')+'><span><b>'+t+'</b><small>'+sub+'</small></span></label>';};
 box.innerHTML='<h4 class="brpkh">Anlagen</h4>'+row('tank','Tankprotokoll',I.tank?I.tank+(I.tank===1?' Eintrag':' Einträge')+' im gewählten Umfang':'keine Einträge',!I.tank)
  +row('liste','Belegliste (Auslagenerstattung)',I.pos?I.pos+(I.pos===1?' Position':' Positionen')+' · '+eurf(I.sum.sum):'keine Positionen',!I.pos)
  +row('belege','Belege',I.bel?I.bel+(I.bel===1?' Datei':' Dateien')+' (Fotos und PDFs)':'keine Belege',!I.bel)
  +(o.liste&&I.pos?'<details class="brlpv" open><summary>Vorschau der Belegliste</summary>'+brListPrev()+'</details>':'')
  +(o.liste||o.belege?'<p class="small warn">Belegliste und Belege enthalten Beträge und Namen. Den Bericht damit nur an die Geschäftsführung weitergeben.</p>':'');}
document.addEventListener('change',function(e){var t=e.target;if(!t.dataset||t.dataset.bra==null)return;BROPT[t.dataset.bra]=t.checked;broSave();brAlgDraw();});
var _brDrawA=drawBericht;drawBericht=function(){_brDrawA.apply(this,arguments);try{brAlgDraw();}catch(e){console.warn(e);}};
/* Tankprotokoll als eigene Seiten */
async function brTankPdf(P0){var V=brTankRows();if(!V.length)return null;var doc=await P0.PDFDocument.create(),F=await doc.embedFont(P0.StandardFonts.Helvetica),B=await doc.embedFont(P0.StandardFonts.HelveticaBold);
 var W=841.89,H=595.28,MG=34,CW=W-2*MG,ink=P0.rgb(0.08,0.12,0.1),mute=P0.rgb(0.38,0.42,0.4),GR=P0.rgb(0.11,0.36,0.27),soft=P0.rgb(0.93,0.96,0.94),ln=P0.rgb(0.82,0.86,0.84),page,y;
 var cols=[{t:'Datum',w:62},{t:'Land',w:40},{t:'Tankstelle / Ort',w:190},{t:'Art',w:70},{t:'Menge',w:60,r:1},{t:'km-Stand',w:70,r:1},{t:'Betrag',w:90,r:1},{t:'Zahlart',w:80},{t:'Bemerkung',w:0}];cols[8].w=CW-cols.slice(0,8).reduce(function(a,c){return a+c.w;},0);
 var txt=function(s,x,yy,sz,b,c,w,r){s=wa(s==null?'':String(s));var f=b?B:F;if(w)while(s&&f.widthOfTextAtSize(s,sz)>w-8)s=s.slice(0,-1);page.drawText(s,{x:r?x+w-4-f.widthOfTextAtSize(s,sz):x+4,y:yy,size:sz,font:f,color:c||ink});};
 var np=function(){page=doc.addPage([W,H]);y=H-MG;page.drawRectangle({x:0,y:H-46,width:W,height:46,color:GR});page.drawText(wa('Tankprotokoll · '+(tourLabel()||'')),{x:MG,y:H-30,size:15,font:B,color:P0.rgb(1,1,1)});y=H-70;};
 var head=function(){var x=MG;page.drawRectangle({x:MG,y:y-15,width:CW,height:18,color:soft});cols.forEach(function(c){txt(c.t,x,y-10,8,true,mute,c.w,c.r);x+=c.w;});y-=22;};
 np();V.forEach(function(v){var t=v.t,s=tkStats(t),R=(t.rows||[]).slice().sort(function(a,b){return String(a.datum||'').localeCompare(String(b.datum||''));});
  if(y<MG+90)np();page.drawText(wa((v.x.o.ruf||v.x.lab)+(v.x.o.kz?' · '+v.x.o.kz:'')+(v.x.o.tour?' · Tour '+v.x.o.tour:'')),{x:MG,y:y-12,size:12,font:B,color:GR});
  var km=num(t.kmE)&&num(t.kmA)?num(t.kmE)-num(t.kmA):0;page.drawText(wa([t.kmA?'km Start '+num(t.kmA).toLocaleString('de-DE'):'',t.kmE?'km Ende '+num(t.kmE).toLocaleString('de-DE'):'',km?km.toLocaleString('de-DE')+' km gefahren':'',s.lit?(Math.round(s.lit*10)/10).toLocaleString('de-DE')+' l Diesel/Benzin':''].filter(Boolean).join('   ·   ')),{x:MG,y:y-26,size:8.5,font:F,color:mute});y-=36;head();
  R.forEach(function(r){if(y<MG+20){np();head();}var x=MG,vals=[dde(r.datum),r.land,[r.firma,r.ort].filter(Boolean).join(', '),tkLab(r.was,TKWAS),num(r.menge)?String(r.menge).replace('.',',')+(r.was==='D'||r.was==='B'||r.was==='A'?' l':''):'',num(r.km)?num(r.km).toLocaleString('de-DE'):'',tkAmt(r),tkLab(r.bez,TKPAY),r.note||r.bem||''];
   vals.forEach(function(vv,i){txt(vv,x,y-9,8.5,i===6,ink,cols[i].w,cols[i].r);x+=cols[i].w;});page.drawLine({start:{x:MG,y:y-14},end:{x:MG+CW,y:y-14},thickness:0.4,color:ln});y-=17;});
  var cur=s.cur||{};y-=4;page.drawText(wa('Summe: '+(Object.keys(cur).map(function(c){return cur[c].toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+c;}).join(' · ')||'–')),{x:MG,y:y-8,size:9.5,font:B,color:ink});y-=28;});
 return await doc.save();}
async function brAttach(bytes){var o=BROPT;if(!(o.tank||o.liste||o.belege))return bytes;var P0=window.PDFLib,doc=await P0.PDFDocument.load(bytes),B=await doc.embedFont(P0.StandardFonts.HelveticaBold),F=await doc.embedFont(P0.StandardFonts.Helvetica),n=0,GR=P0.rgb(0.11,0.36,0.27);
 var add=async function(title,sub,srcBytes,idx){if(!srcBytes)return;var src=await P0.PDFDocument.load(srcBytes,{ignoreEncryption:true}),all=src.getPageIndices(),use=idx?idx.filter(function(i){return i<all.length;}):all;if(!use.length)return;n++;
  var d=doc.addPage([595.28,841.89]);d.drawRectangle({x:0,y:841.89-120,width:595.28,height:120,color:GR});d.drawText(wa('Anlage '+n),{x:40,y:841.89-60,size:13,font:F,color:P0.rgb(1,1,1)});d.drawText(wa(title),{x:40,y:841.89-92,size:26,font:B,color:P0.rgb(1,1,1)});
  if(sub)d.drawText(wa(sub),{x:40,y:841.89-150,size:10,font:F,color:P0.rgb(0.35,0.4,0.38)});
  var cp=await doc.copyPages(src,use);cp.forEach(function(p){doc.addPage(p);});};
 if(o.tank){try{await add('Tankprotokoll','Alle Tankeinträge der Fahrzeuge im gewählten Umfang.',await brTankPdf(P0));}catch(e){console.warn(e);}}
 if(o.liste||o.belege){ABNOB=!o.belege;ABLP=0;var ab_b=null;try{ab_b=await abPdf();}finally{ABNOB=false;}
  if(ab_b){var tot=(await P0.PDFDocument.load(ab_b)).getPageCount(),lp=ABLP||tot,iL=[],iB=[];for(var i=0;i<tot;i++)(i<lp?iL:iB).push(i);
   if(o.liste)await add('Belegliste','Auslagenerstattung mit allen Positionen'+(abMulti()?' · '+abScopeTxt():'')+'.',ab_b,iL);
   if(o.belege&&iB.length)await add('Belege','Fotos und PDFs der Quittungen in der Reihenfolge der Positionen.',ab_b,iB);}}
 return await doc.save();}
var _brPdfA=buildBerichtPdf;buildBerichtPdf=async function(){var b=await _brPdfA.apply(this,arguments);var o=BROPT;if(!(o.tank||o.liste||o.belege))return b;brSwap();brOn();try{return await brAttach(b);}finally{brOff();}};
document.addEventListener('click',function(e){if(!e.target.closest('#ab-tobr'))return;try{openPanel('bericht',true);}catch(x){}setTimeout(function(){BROPT.liste=true;broSave();try{drawBericht();}catch(x){}var s=$('br-exp');if(s)s.scrollIntoView({behavior:'smooth',block:'start'});},250);});

/* ===== Mehrere Ziele vor Ort: „Ziel mit Übernachtung“ (Nächte + Weiterfahrt), weiteres Ziel anhängen, Übernachtung vorschlagen ===== */
function zN(o){return Math.max(0,Math.round(num(o&&o.nights)));}
function zNights(o){var n=zN(o);return n+(n===1?' Nacht':' Nächte');}
function zDep(o,arr){var n=zN(o)||(o&&o.type==='aufenthalt'?1:0),hm=String(o&&o.dep||'08:00').split(':'),d=new Date(arr);d.setHours(0,0,0,0);d.setDate(d.getDate()+n);d.setHours(+hm[0]||0,+hm[1]||0,0,0);return d;}
function zYmd(d){var p=function(x){return (x<10?'0':'')+x;};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
var _zDwell=dwellOf;dwellOf=function(s,arr){if(s&&s.k==='via'&&s.o&&s.o.type==='aufenthalt'){if(!arr)return 0;var d=zDep(s.o,arr);return Math.max(0,(d-arr)/60000);}return _zDwell.apply(this,arguments);};
function dwTxt(r){if(r&&r.s&&vt(r.s)==='aufenthalt'){var n=zN(r.s.o)||1;return n+(n===1?' Nacht':' Nächte')+', weiter '+(r.dep?stamp(r.dep):'');}return Math.round(num(r&&r.dwell))+' Min.';}
function zRow(s){try{var R=T()===S?sched():null;return R?R.rows.find(function(x){return x.s.key===s.key;}):null;}catch(e){return null;}}
function zUnterkunft(arr,dep){var a=zYmd(arr);return uList().find(function(u){return u.von===a||(u.von&&u.bis&&u.von<=a&&u.bis>a);});}
function zielFields(s,id,r){var o=s.o,isZ=s.k==='ziel',n=zN(o)||(isZ?0:1),h='<div class="zf"><div class="stepf"><label for="'+id+'-nights">'+(isZ?'Nächte am Ziel':'Nächte')+'</label><div class="stepper"><button type="button" class="stb" data-sd="-1" data-for="'+id+'-nights" aria-label="Weniger Nächte">−</button><input type="number" min="'+(isZ?0:1)+'" max="30" step="1" inputmode="numeric" id="'+id+'-nights" data-f="nights" value="'+n+'"><button type="button" class="stb" data-sd="1" data-for="'+id+'-nights" aria-label="Mehr Nächte">+</button></div></div>'
  +'<div><label for="'+id+'-dep">'+(isZ?'Rückfahrt um':'Weiterfahrt um')+'</label><input type="time" id="'+id+'-dep" data-f="dep" value="'+esc(o.dep||'08:00')+'"></div></div>';
 if(r&&r.arr&&(n||!isZ)){var dep=zDep(o,r.arr),u=zUnterkunft(r.arr,dep);
  h+='<p class="small zinfo">Ankunft '+esc(stamp(r.arr))+' · '+(isZ?'Rückfahrt':'Weiterfahrt')+' '+esc(stamp(dep))+'</p>';
  h+=u?'<p class="small zinfo ok">Übernachtung: <b>'+esc(u.name||'Unterkunft')+'</b>'+(uZeitraum(u)?' · '+esc(uZeitraum(u)):'')+'</p>':'<button type="button" class="linkbtn" data-act="zu">Übernachtung hier anlegen ('+esc(dde(zYmd(r.arr)))+' bis '+esc(dde(zYmd(dep)))+')</button>';
  if(isZ&&n){var R=S.rueck||{},want=zYmd(dep),wt=String(o.dep||'08:00');if(R.date!==want||R.time!==wt)h+='<button type="button" class="linkbtn" data-act="rkdate">Rückfahrt auf '+esc(stamp(dep))+' setzen</button>';}}
 return '<div class="zwrap">'+h+'</div>';}
function zielAct(a,s){if(a==='zu'){var r=zRow(s);if(!r||!r.arr)return true;var dep=zDep(s.o,r.arr);
  var u={reg:regionOf(),tour:'',tours:(S.tour&&S.tour!=='*')?[S.tour]:(tourSelL()||[]).slice(),id:rid(),name:'',art:'Hotel',addr:s.o.addr||'',tel:'',lat:s.o.lat,lon:s.o.lon,von:zYmd(r.arr),bis:zYmd(dep),teams:[],hinweis:'Übernachtung in '+stName(s),zimmer:[]};
  S.unterkuenfte.push(u);touch('unterkunft');try{drawUnterkunft();}catch(e){}keepFocus(drawStations);toast('Übernachtung für '+stName(s)+' angelegt. Hotel unter „Übernachtungen“ eintragen.');return true;}
 if(a==='rkdate'){var r2=zRow(s);if(!r2||!r2.arr)return true;var d=zDep(s.o,r2.arr);if(!S.rueck)return true;S.rueck.date=zYmd(d);S.rueck.time=String(s.o.dep||'08:00');touch('rueck');try{rkFill();}catch(e){}keepFocus(drawStations);renderRoadbook();toast('Rückfahrt auf '+stamp(d)+' gesetzt.');return true;}
 return false;}
function zielAdd(){if(T()!==S)return;var z=S.ziel||{};if(z.lat==null&&!z.name){toast('Bitte zuerst das bisherige Ziel festlegen.');return;}
 var v=Object.assign({},z,{id:rid(),type:'aufenthalt',nights:zN(z)||2,dep:z.dep||'08:00',dwell:0});S.vias.push(v);S.ziel={name:'',lat:null,lon:null};if(!S.legKm)S.legKm=[];S.legKm.push(0);
 try{geoChanged();}catch(e){}touch('strecke','route');drawStations();renderRoadbook();
 setTimeout(function(){var el=document.getElementById('st-ziel');if(el&&APP.pid==='strecke'){el.scrollIntoView({behavior:'smooth',block:'center'});var hd=el.querySelector('.clhd');if(hd&&!el.classList.contains('op'))try{hd.click();}catch(e){}var inp=el.querySelector('[data-f=name]');if(inp)inp.focus();}},150);
 toast(stName({k:'via',o:v})+' ist jetzt ein Ziel mit Übernachtung. Bitte das neue Ziel eintragen und die Route neu berechnen.');}
document.addEventListener('click',function(e){if(e.target.closest('#addziel')){e.preventDefault();e.stopPropagation();zielAdd();}},true);

/* ===== Maut je Land: Planung (Befreiung, gebucht, Mautbox aktivieren …), Anzeige im Roadbook, PDF und Web-Version ===== */
var MST=[['','Noch offen','o'],['frei','Mautbefreit','g'],['gebucht','Bereits gebucht','g'],['box','Mautbox aktivieren','a'],['kaufen','Vor Ort kaufen','a'],['keine','Keine Maut nötig','n']];
var MSTX={frei:'Befreiungsnachweis mitführen und bei Kontrolle vorzeigen.',gebucht:'Nichts zu tun, Maut ist bereits bezahlt.',box:'Fahrende: Mautbox vor der Grenze einschalten bzw. auf das Land umstellen.',kaufen:'Fahrende: Vignette oder Maut vor der Grenze bzw. an der ersten Tankstelle kaufen.',keine:''};
function mautL(){return (LIREG[regionOf()]||[]).filter(function(k){return LI[k];});}
function mautCls(){var c=[['p','Pkw / Kleinbus']];c.push(['l','Lkw über 3,5 t']);if(num(S.bus)>0||(S.fz&&S.fz.bus&&S.fz.bus.length))c.push(['b','Reisebus']);return c;}
function mautOf(k){if(!S.maut||typeof S.maut!=='object')S.maut={};return S.maut[k]||{};}
function mautSt(v){for(var i=0;i<MST.length;i++)if(MST[i][0]===(v||''))return MST[i];return MST[0];}
function mautAny(){var L=mautL();return L.some(function(k){var m=mautOf(k);return m.p||m.l||m.b||m.n;});}
/* Fahreraktionen als Text, z. B. für Hinweise */
function mautActs(){var out=[],C=mautCls();mautL().forEach(function(k){var m=mautOf(k);C.forEach(function(c){if(m[c[0]]==='box'||m[c[0]]==='kaufen')out.push({k:k,c:c[1],s:m[c[0]]});});});return out;}
/* Planung */
function mautSumUpd(){var el=$('mautsum');if(!el)return;var L=mautL(),C=mautCls(),ok=0,act=0;L.forEach(function(k){var m=mautOf(k),st=C.map(function(c){return mautSt(m[c[0]])[2];});if(st.indexOf('a')>=0)act++;if(st.every(function(v){return v==='g'||v==='n'||v==='a';}))ok++;});el.textContent=L.length?ok+' von '+L.length+' Ländern festgelegt'+(act?' · '+act+' mit Aufgabe für die Fahrenden':''):'';}
function mautDraw(force){var host=$('mautedit');if(!host)return;mautSumUpd();if(!force&&host.contains(document.activeElement))return;var L=mautL(),C=mautCls();
 var sig=JSON.stringify([L,C,S.maut||{}]);if(!force&&host.dataset.sig===sig)return;host.dataset.sig=sig;
 if(!L.length){host.innerHTML='<p class="small mute">Bitte zuerst unter „Konvoi und Deckblatt“ die Region wählen. Dann erscheinen hier die Länder der Route.</p>';return;}
 var SH={'':'offen',frei:'befreit',gebucht:'gebucht',box:'Mautbox',kaufen:'vor Ort kaufen',keine:'keine Maut'};
 host.innerHTML='<div class="mtiles">'+L.map(function(k){var m=mautOf(k),x=LI[k],open=m.n||MTOPEN[k],sts=C.map(function(c){return mautSt(m[c[0]])[2];}),
   st=sts.indexOf('a')>=0?'a':(sts.every(function(v){return v==='g'||v==='n';})?'g':'o'),lab=st==='a'?'Fahrende müssen handeln':st==='g'?'Alles geklärt':'Noch offen';
   return '<div class="mtile '+st+'" data-mk="'+k+'"><div class="mtt2"><span class="mcc" aria-hidden="true">'+k+'</span><span class="mtn2"><b>'+esc(x.n)+'</b><span>'+lab+'</span></span>'
   +'<button type="button" class="mtnb'+(m.n?' on':'')+'" data-mtnote="'+k+'" aria-label="Hinweis für die Fahrenden, '+esc(x.n)+'" title="Hinweis für die Fahrenden"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/></svg></button></div>'
   +'<div class="mtsel">'+C.map(function(c){var id='mt-'+k+'-'+c[0];return '<div class="mtf"><label for="'+id+'">'+c[1].replace(' / Kleinbus','').replace(' über 3,5 t','')+'</label><select id="'+id+'" data-mc="'+c[0]+'" class="mts '+mautSt(m[c[0]])[2]+'">'+MST.map(function(s2){return '<option value="'+s2[0]+'"'+((m[c[0]]||'')===s2[0]?' selected':'')+'>'+SH[s2[0]]+'</option>';}).join('')+'</select></div>';}).join('')+'</div>'
   +(open?'<input class="mtni" data-mc="n" type="text" value="'+esc(m.n||'')+'" placeholder="Hinweis, z. B. Befreiung im Handschuhfach" aria-label="Hinweis für die Fahrenden, '+esc(x.n)+'">':'')
   +(x.pkw||x.lkw?'<details class="mtinfo"><summary>Üblich im Land</summary><p>'+esc([x.pkw,x.lkw].filter(Boolean).join(' '))+'</p></details>':'')+'</div>';}).join('')+'</div>';}
var MTOPEN={};
document.addEventListener('click',function(e){var b=e.target.closest('[data-mtnote]');if(!b)return;var k=b.dataset.mtnote;MTOPEN[k]=!MTOPEN[k]||!!mautOf(k).n;mautDraw(true);var i=document.querySelector('#mautedit [data-mk="'+k+'"] .mtni');if(i)i.focus();});
function mautSet(k,f,v){if(!S.maut||typeof S.maut!=='object')S.maut={};var m=Object.assign({},S.maut[k]||{});if(v)m[f]=v;else delete m[f];if(Object.keys(m).length)S.maut[k]=m;else delete S.maut[k];touch('strecke');try{renderRoadbookSoon();}catch(e){}}
(function(){var st=$('fzedit');if(!st||$('mautpanel'))return;var p=st.closest('.panel');if(!p)return;var d=document.createElement('details');d.className='mautsec';d.id='mautpanel';
 d.innerHTML='<summary class="mauth"><span>Maut je Land</span><small id="mautsum"></small></summary><p class="small" style="margin-top:-4px">Je Land und Fahrzeugart: befreit, gebucht oder was die Fahrenden tun müssen. Steht im Roadbook, im PDF und bei den Etappen der Web-Version.</p><div id="mautedit"></div>';
 p.appendChild(d);
 d.addEventListener('change',function(e){var t=e.target,c=t.closest('[data-mk]');if(!c||!t.dataset.mc)return;mautSet(c.dataset.mk,t.dataset.mc,t.value.trim());if(t.tagName==='SELECT'){var fid=t.id;mautDraw(true);var nf=fid&&document.getElementById(fid);if(nf)nf.focus();}});
 mautDraw(true);})();
/* Roadbook-Ansicht in der App */
function mautRbHtml(){var L=mautL(),C=mautCls();if(!mautAny())return '';
 return '<h3 class="rbh">Maut auf der Route</h3>'+L.map(function(k){var m=mautOf(k);return '<div class="tpcard mtrb"><b><span class="licc">'+k+'</span> '+esc(LI[k].n)+'</b><div class="mtchips">'+C.map(function(c){var s=mautSt(m[c[0]]);return '<span class="mtchip '+s[2]+'"><small>'+esc(c[1])+'</small>'+esc(s[1])+'</span>';}).join('')+'</div>'+(m.n?'<p class="small" style="margin:6px 0 0">'+esc(m.n)+'</p>':'')+'</div>';}).join('');}
var _mtRb=tpRbDraw;tpRbDraw=function(){_mtRb.apply(this,arguments);var el=$('otempo');if(!el)return;var h=mautRbHtml();if(h)el.insertAdjacentHTML('afterbegin',h);};
var _mtRr=renderRoadbook;renderRoadbook=function(){_mtRr.apply(this,arguments);try{mautDraw();}catch(e){}};
/* PDF: Block nach dem Zeitplan */
function pdfMaut(o){if(!mautAny())return;var L=mautL(),C=mautCls(),cw=C.length===3?92:112,nw=o.CW-92-cw*C.length;
 o.sect('Maut auf der Route',120);
 o.table([{t:'Land',w:92,bold:true}].concat(C.map(function(c){return {t:c[1],w:cw};})).concat([{t:'Hinweis',w:nw}]),L.map(function(k){var m=mautOf(k),act=false;
  var cells=[LI[k].n].concat(C.map(function(c){var s=mautSt(m[c[0]]);if(s[2]==='a')act=true;return {t:s[1],b:s[2]==='a',c:s[2]==='a'?'w':(s[2]==='o'?'m':null)};}));
  var sts=C.map(function(c){return m[c[0]]||'';}),auto=sts.indexOf('box')>=0?'Mautbox vor der Grenze einschalten.':sts.indexOf('kaufen')>=0?'Vor der Grenze kaufen.':sts.indexOf('frei')>=0?'Befreiungsnachweis mitführen.':'';cells.push(m.n||auto);return {color:act?o.warn:null,cells:cells};}));
 var A=mautActs();if(A.length)o.para('Aktion der Fahrenden: '+A.map(function(a){return a.k+' ('+a.c+'): '+mautSt(a.s)[1];}).join(' · ')+'. Rechtzeitig vor der Grenze erledigen.',9.5,true,o.warn,4);}
/* Maut je Etappe: Länder, in die die Etappe hineinführt (nach Länderkennung der Stationen) */
function mautEt(a,b,first){var L=mautL(),ca=a&&a.s&&a.s.o&&a.s.o.cc,cb=b&&b.s&&b.s.o&&b.s.o.cc,ia=L.indexOf(ca),ib=L.indexOf(cb);if(ib<0)return [];if(ia<0)ia=ib;
 var K=[];if(ia<=ib){for(var i=ia+(first?0:1);i<=ib;i++)K.push(L[i]);}else{for(var j=ia-(first?0:1);j>=ib;j--)K.push(L[j]);}
 var C=mautCls();return K.map(function(k){var m=mautOf(k),p=C.filter(function(c){return m[c[0]];}).map(function(c){var s=mautSt(m[c[0]]);return {c:c[1].replace(' / Kleinbus','').replace(' über 3,5 t',''),t:s[1],a:s[2]==='a'};});
  return p.length||m.n?{k:k,n:LI[k]?LI[k].n:k,p:p,note:m.n||'',act:p.some(function(x){return x.a;})}:null;}).filter(Boolean);}

/* ===== Geteilter Link aktualisiert sich automatisch: nach Änderungen in der App (eigene oder aus der Mappe) wird die Web-Version im Hintergrund neu verschlüsselt hochgeladen. ===== */
var RBA={dirty:false,last:0,busy:false,act:0,msg:''};
async function rbHash(t){try{var d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return rbB64u(new Uint8Array(d)).slice(0,22);}catch(e){return String(t.length);}}
function rbStrip(h){return h.replace(/<footer>Stand [^·]*·/,'<footer>');}
/* beim Teilen: Umfang und Optionen am Link merken */
var _rbaPub=rbPublish;rbPublish=async function(html){var cur=await _rbaPub.apply(this,arguments);try{var L=rbLinks(),k=rbLinkKey();if(L[k]){L[k].opt=JSON.parse(JSON.stringify(pdfOpt()));L[k].kv=PDFO.kv||false;L[k].kvSel=(PDFO.kvSel||[]).slice();L[k].h=await rbHash(rbStrip(html));L[k].auto=new Date().toISOString();rbLinksSave(L);cur=L[k];}}catch(e){}return cur;};
async function rbUpload(cur,html){var key=await crypto.subtle.importKey('raw',rbUnhex(cur.k),'AES-GCM',false,['encrypt']),iv=rbRand(12),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(html))),all=new Uint8Array(12+ct.length);all.set(iv,0);all.set(ct,12);
 return rbRpc('rb_freigabe_speichern',{p_id:cur.id,p_token:cur.t,p_inhalt:'v1:'+rbB64(all)});}
/* Links dieser Tour bzw. dieses Landes (gleiches Jahr) */
function rbaKeys(){var L=rbLinks(),y=String(S.date||'').slice(0,4),r=regionOf()||'',t=S.tour||'';return Object.keys(L).filter(function(k){var p=k.split('|'),c=L[k];if(!shareActive(c)||!c.id||!/^[0-9a-f]{64}$/.test(c.k||''))return false;return p[0]==='tour'?(p[1]===r&&p[2]===t&&p[3]===y):(p[0]==='kv'&&p[1]===r&&p[3]===y);});}
function rbaIdle(){var a=document.activeElement;return !(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))&&Date.now()-RBA.act>(RBA.hidden?0:15000);}
async function rbaRun(force){if(RBA.busy||!navigator.onLine)return;if((typeof KVON!=='undefined'&&KVON)||(typeof BRD!=='undefined'&&BRD>0))return;
 var ks=rbaKeys();if(!ks.length){RBA.dirty=false;return;}if(!force&&!rbaIdle())return;
 RBA.busy=true;RBA.dirty=false;var L=rbLinks(),saveKv=PDFO.kv,saveSel=PDFO.kvSel,n=0;
 try{for(var i=0;i<ks.length;i++){var k=ks[i],cur=L[k];if(cur.kv&&!force&&!rbaIdle())continue;
   PDFO.kv=cur.kv||false;PDFO.kvSel=cur.kvSel||saveSel;
   var opt=Object.assign(pdfOpt(),cur.opt||{}),html=await buildRoadbookHtml(opt),h=await rbHash(rbStrip(html));
   PDFO.kv=saveKv;PDFO.kvSel=saveSel;
   if(h===cur.h||!shareActive(cur)||rbLinks()[k]?.id!==cur.id||rbLinks()[k]?.paused)continue;
   var id=await rbUpload(cur,html);if(id&&id!==cur.id)cur.id=id;cur.h=h;cur.d=new Date().toISOString();cur.auto=cur.d;L[k]=cur;n++;}
  if(n){const fresh=rbLinks();for(const key of ks)if(fresh[key]?.id===L[key]?.id&&!fresh[key].paused)fresh[key]=L[key];rbLinksSave(fresh);RBA.msg='';try{rbLinkDraw();}catch(e){}}}
 catch(e){RBA.msg='Automatische Aktualisierung gerade nicht möglich, neuer Versuch folgt.';RBA.dirty=true;try{rbLinkDraw();}catch(x){}}
 finally{PDFO.kv=saveKv;PDFO.kvSel=saveSel;RBA.busy=false;}}
function rbaMark(){RBA.dirty=true;RBA.last=Date.now();}
var _rbaT=touch;touch=function(){var r=_rbaT.apply(this,arguments);if(!(typeof KVON!=='undefined'&&KVON))rbaMark();return r;};
var _rbaR=remoteChange;remoteChange=function(){var r=_rbaR.apply(this,arguments);rbaMark();return r;};
['input','keydown','pointerdown'].forEach(function(ev){document.addEventListener(ev,function(){RBA.act=Date.now();},true);});
setInterval(function(){if(RBA.dirty&&Date.now()-RBA.last>20000)rbaRun(false);},15000);
document.addEventListener('visibilitychange',function(){RBA.hidden=document.hidden;if(document.hidden&&RBA.dirty)rbaRun(true);});
/* Hinweis am Link */
var _rbaDraw=rbLinkDraw;rbLinkDraw=function(){_rbaDraw.apply(this,arguments);var host=$('rbLinkBox'),cur=rbLinks()[rbLinkKey()];if(!host||!cur)return;var m=host.querySelector('.stm');if(!m)return;
 m.textContent=(shareActive(cur)?'Automatische Aktualisierung aktiv. Stand ':'Automatische Aktualisierung aus. Stand ')+new Date(cur.d).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'})+'. Online bis zum Jahreswechsel abrufbar. Offline-Kopien können bleiben.'+(RBA.msg?' '+RBA.msg:'');};

/* ===== Verkehrsunfallbericht: Maske je Fahrzeug, Export als ausgefülltes Original-Formular (unfallbericht.pdf).
   Die Angaben bleiben nur auf diesem Gerät (nicht in der Mappe) und werden im Folgejahr nicht mehr geladen. ===== */
var UFK='roadbook-unfall';
try{const prior=JSON.parse(localStorage.getItem(UFK)||'null');if(prior&&Number(prior.y)>0&&Number(prior.y)<new Date().getFullYear())localStorage.removeItem(UFK)}catch{}
function ufLoad(){var y=String(new Date().getFullYear()),o;try{o=JSON.parse(localStorage.getItem(UFK)||'null');}catch(e){o=null;}if(!o||o.y!==y)o={y:y,r:{}};return o;}
function ufSave(o){try{localStorage.setItem(UFK,JSON.stringify(o));}catch(e){toast('Speicher voll: Skizze oder Unterschrift konnte nicht gesichert werden.');}}
var UFS=[['parkte / hielt'],['verließ einen Parkplatz / öffnete eine Wagentür'],['parkte ein'],['verließ einen Parkplatz, ein privates Grundstück, einen Weg'],['begann, in einen Parkplatz, ein privates Grundstück, einen Weg einzufahren'],['fuhr in einen Kreisverkehr ein'],['fuhr in einem Kreisverkehr'],['prallte beim Fahren in der gleichen Richtung und in der gleichen Kolonne auf das Heck auf'],['fuhr in der gleichen Richtung und in einer anderen Kolonne'],['wechselte die Kolonne'],['überholte'],['bog nach rechts ab'],['bog nach links ab'],['setzte zurück'],['wechselte auf die Gegenfahrbahn'],['kam von rechts (auf einer Kreuzung)'],['hatte ein Vorfahrtszeichen oder eine rote Ampel missachtet']];
var UFSY=[157.2,171.2,194.5,208.5,231.8,264.2,287.5,301.5,333.9,357.2,371.2,385.2,399.3,413.3,427.3,441.4,464.6];
/* Felder je Fahrzeug: [Schlüssel, Beschriftung, x, Grundlinie (von oben), Breite, Gruppe] */
var UFV=[['vn_name','Name','40','143','160','6. Versicherungsnehmer / Versicherter'],['vn_vor','Vorname','50','155.5','150'],['vn_adr','Anschrift','49','168.5','151'],['vn_plz','Postleitzahl','57','181','42'],['vn_land','Land','120','181','80'],['vn_tel','Telefon oder E-Mail','86','194','114'],
 ['fz_marke','Marke, Typ','17','242','90','7. Fahrzeug'],['fz_kz','Amtliches Kennzeichen','17','263','92'],['fz_land','Land der Zulassung','17','284','92'],['an_kz','Anhänger: Kennzeichen','115','263','85'],['an_land','Anhänger: Land der Zulassung','115','284','85'],
 ['vs_name','Name','40','314.5','160','8. Versicherungsunternehmen'],['vs_vnr','Vertragsnummer','74','327','126'],['vs_gk','Nummer der Grünen Karte','110','340','90'],['vs_von','Gültig vom','116','362.5','36'],['vs_bis','Gültig bis','166','362.5','34'],
 ['gs_name','Geschäftsstelle: Name','40','388','160'],['gs_adr','Geschäftsstelle: Anschrift','49','401','151'],['gs_ort','Geschäftsstelle: Ort','17','413.5','81'],['gs_land','Geschäftsstelle: Land','120','413.5','80'],['gs_tel','Geschäftsstelle: Telefon oder E-Mail','86','426','114'],
 ['fa_name','Name','40','481.5','160','9. Fahrer (siehe Führerschein)'],['fa_vor','Vorname','50','494','150'],['fa_geb','Geburtsdatum','67','507','133'],['fa_adr','Anschrift','49','520','151'],['fa_ort','Postleitzahl und Ort','17','532.5','81'],['fa_land','Land','120','532.5','80'],['fa_tel','Telefon oder E-Mail','86','545','114'],['fa_fs','Führerschein-Nr.','76','558','124'],['fa_kl','Klasse (A, B, …)','72','571','128'],['fa_fsb','Führerschein gültig bis','96','584','104']];
var UFSIDE=[['','keine Angabe'],['v','vorne'],['vr','vorne rechts'],['r','rechts'],['hr','hinten rechts'],['h','hinten'],['hl','hinten links'],['l','links'],['vl','vorne links']];
var UFPIC={moto:{x:28,y:670,w:12,h:48,n:'Motorrad'},pkw:{x:60.5,y:661,w:23,h:66,n:'Pkw'},lkw:{x:101.5,y:658,w:33,h:72,n:'Lkw / Bus'}};
function ufKey(t,i){return t?t+'-'+i:'frei';}
function ufGet(key,lab,o){var S0=ufLoad();if(!S0.r[key]){var d={a:{},b:{},g:{},sa:[],sb:[]};if(o){d.a.fz_kz=o.kz||'';d.a.fz_land='D';var nm=String(o.leiter||'').trim().split(/\s+/);if(nm[0]){d.a.fa_name=nm.length>1?nm[nm.length-1]:nm[0];d.a.fa_vor=nm.length>1?nm.slice(0,-1).join(' '):'';}d.a.vn_land='Deutschland';d.a.pic=o.t==='pkw'?'pkw':'lkw';}
  d.g.datum=new Date().toISOString().slice(0,10);d.g.zeit=new Date().toTimeString().slice(0,5);S0.r[key]={lab:lab||'',d:d,at:Date.now()};ufSave(S0);}return S0.r[key];}
function ufPut(key,rec){var S0=ufLoad();rec.at=Date.now();S0.r[key]=rec;ufSave(S0);}
/* Maske */
function ufOpen(key,lab,o){var rec=ufGet(key,lab,o),d=rec.d;document.querySelectorAll('.ufdlg').forEach(function(x){x.remove();});
 var dlg=document.createElement('div');dlg.className='ufdlg';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-label','Verkehrsunfallbericht');
 var inp=function(sc,k,l,type,ph){var id='uf-'+sc+'-'+k,v=(d[sc]||{})[k]||'';return '<div class="uff"><label for="'+id+'">'+esc(l)+'</label><input id="'+id+'" data-s="'+sc+'" data-k="'+k+'" type="'+(type||'text')+'" value="'+esc(v)+'"'+(ph?' placeholder="'+esc(ph)+'"':'')+'></div>';};
 var yn=function(sc,k,l){var v=(d[sc]||{})[k]||'';return '<div class="uff ufyn"><span>'+esc(l)+'</span><div class="seg" role="group" aria-label="'+esc(l)+'">'+[['nein','nein'],['ja','ja']].map(function(x){return '<button type="button" data-yn="'+sc+'|'+k+'|'+x[0]+'" aria-pressed="'+(v===x[0])+'">'+x[1]+'</button>';}).join('')+'</div></div>';};
 var veh=function(sc){var g='',h='';UFV.forEach(function(f){if(f[5]){if(g)h+='</div></fieldset>';g=f[5];h+='<fieldset><legend>'+esc(g)+'</legend><div class="ufg">';}h+=inp(sc,f[0],f[1],/geb|_von|_bis|fsb/.test(f[0])?'text':'text',/geb|_von|_bis|fsb/.test(f[0])?'TT.MM.JJJJ':'');});
  h+='</div></fieldset>'+yn(sc,'vers','Sachschäden am Fahrzeug durch den Vertrag versichert?');return h;};
 var side=function(sc){var v=d[sc]||{};return '<div class="ufg"><div class="uff"><label for="uf-'+sc+'-pic">Fahrzeugart im Bild</label><select id="uf-'+sc+'-pic" data-s="'+sc+'" data-k="pic">'+Object.keys(UFPIC).map(function(k){return '<option value="'+k+'"'+((v.pic||'pkw')===k?' selected':'')+'>'+UFPIC[k].n+'</option>';}).join('')+'</select></div>'
  +'<div class="uff"><label for="uf-'+sc+'-side">Erste Aufprallstelle (Pfeil)</label><select id="uf-'+sc+'-side" data-s="'+sc+'" data-k="side">'+UFSIDE.map(function(s){return '<option value="'+s[0]+'"'+((v.side||'')===s[0]?' selected':'')+'>'+s[1]+'</option>';}).join('')+'</select></div></div>'
  +'<div class="uff"><label for="uf-'+sc+'-dmg">11. Sichtbare Schäden</label><textarea id="uf-'+sc+'-dmg" data-s="'+sc+'" data-k="dmg" rows="2">'+esc(v.dmg||'')+'</textarea></div>'
  +'<div class="uff"><label for="uf-'+sc+'-bem">14. Eigene Bemerkungen</label><textarea id="uf-'+sc+'-bem" data-s="'+sc+'" data-k="bem" rows="2">'+esc(v.bem||'')+'</textarea></div>';};
 var umst='<div class="ufu"><div class="ufuh"><span></span><b class="ca">A</b><b class="cb">B</b></div>'+UFS.map(function(s,i){var n=i+1;return '<div class="ufur"><span><small>'+n+'</small> '+esc(s[0])+'</span>'+['a','b'].map(function(sc){var on=(d[sc+'u']||[]).indexOf(n)>=0;return '<label class="ufck c'+sc+'"><input type="checkbox" data-u="'+sc+'" value="'+n+'"'+(on?' checked':'')+'><span class="vh">'+(sc==='a'?'Fahrzeug A':'Fahrzeug B')+': '+esc(s[0])+'</span></label>';}).join('')+'</div>';}).join('')
  +'<div class="ufur ufsum"><span>Anzahl der angekreuzten Felder</span><b class="ca" data-cnt="a">0</b><b class="cb" data-cnt="b">0</b></div></div>';
 dlg.innerHTML='<div class="ufin"><div class="ufhd"><div><b>Verkehrsunfallbericht</b><span>'+esc(lab||'ohne Fahrzeug')+'</span></div><button type="button" class="mini" data-ufx>Schließen</button></div>'
  +'<p class="small mute">Fahrzeug A ist unser Fahrzeug, Fahrzeug B der Unfallgegner. Das Formular liegt im Browser. Beim nächsten Start im Folgejahr entfernt die App den alten Formularstand. Für die Löschung „Formular leeren“ nutzen. Der Export füllt das Original-Formular aus. Bei Verletzten zuerst 112 rufen.</p>'
  +'<details open class="ufsec"><summary>1–5 Unfall</summary><div class="ufg">'+inp('g','datum','1. Datum des Unfalls','date')+inp('g','zeit','Zeit','time')+'</div>'+inp('g','ort','2. Postleitzahl / Ort','text','z. B. 5700 Pleven, Bulgarien')+yn('g','verl','3. Verletzte, auch Leichtverletzte')+yn('g','sfz','4. Sachschäden an anderen Fahrzeugen als A und B')+yn('g','sgg','4. Sachschäden an anderen Gegenständen als Fahrzeugen')+'<div class="uff"><label for="uf-g-zeugen">5. Zeugen: Namen, Anschriften, Telefon</label><textarea id="uf-g-zeugen" data-s="g" data-k="zeugen" rows="3">'+esc(d.g.zeugen||'')+'</textarea></div></details>'
  +'<details class="ufsec ua"><summary>Fahrzeug A (unser Fahrzeug)</summary>'+veh('a')+'</details>'
  +'<details class="ufsec ub"><summary>Fahrzeug B (Unfallgegner)</summary>'+veh('b')+'</details>'
  +'<details class="ufsec"><summary>12. Unfallumstände</summary><p class="small mute">Für jedes Fahrzeug ankreuzen, was zutrifft.</p>'+umst+'</details>'
  +'<details class="ufsec"><summary>13. Skizze des Unfalls</summary><p class="small mute">Mit Finger oder Maus zeichnen: Fahrspuren, Fahrtrichtung von A und B als Pfeile, Position beim Aufprall, Verkehrszeichen, Straßennamen.</p><div class="ufpadw sk"><canvas class="ufpad" data-pad="sk" width="1011" height="504" aria-label="Skizze des Unfalls, zum Zeichnen"></canvas></div>'
   +'<div class="row ufpt"><div class="seg" role="group" aria-label="Stiftfarbe">'+[['#111','Schwarz'],['#1e4fa8','A blau'],['#e09a00','B gelb']].map(function(c,i){return '<button type="button" data-col="'+c[0]+'" aria-pressed="'+(i===0)+'">'+c[1]+'</button>';}).join('')+'</div><button type="button" class="mini" data-undo="sk">Rückgängig</button><button type="button" class="mini" data-clr="sk">Leeren</button></div></details>'
  +'<details class="ufsec ua"><summary>10, 11, 14 Fahrzeug A: Aufprall, Schäden, Bemerkungen</summary>'+side('a')+'</details>'
  +'<details class="ufsec ub"><summary>10, 11, 14 Fahrzeug B: Aufprall, Schäden, Bemerkungen</summary>'+side('b')+'</details>'
  +'<details class="ufsec"><summary>15. Unterschriften der Fahrer</summary><p class="small mute">Unbedingt von beiden Fahrern unterschreiben lassen. Die Unterschrift ist keine Anerkennung der Haftung.</p><div class="ufsig">'+['a','b'].map(function(sc){return '<div><span class="c'+sc+'">Fahrer '+sc.toUpperCase()+'</span><div class="ufpadw sg"><canvas class="ufpad" data-pad="s'+sc+'" width="600" height="240" aria-label="Unterschrift Fahrer '+sc.toUpperCase()+'"></canvas></div><button type="button" class="mini" data-clr="s'+sc+'">Leeren</button></div>';}).join('')+'</div></details>'
  +'<div class="ufft"><button type="button" class="mini danger" data-ufdel>Formular leeren</button><button type="button" class="primary" data-ufpdf>Als PDF exportieren</button></div></div>';
 document.body.appendChild(dlg);
 var save=function(){ufPut(key,rec);};
 var cnt=function(){['a','b'].forEach(function(sc){var c=dlg.querySelector('[data-cnt="'+sc+'"]');if(c)c.textContent=(d[sc+'u']||[]).length;});};cnt();
 dlg.addEventListener('input',function(e){var t=e.target;if(t.dataset.s){d[t.dataset.s]=d[t.dataset.s]||{};d[t.dataset.s][t.dataset.k]=t.value;save();}});
 dlg.addEventListener('change',function(e){var t=e.target;if(t.dataset.s){d[t.dataset.s][t.dataset.k]=t.value;save();}if(t.dataset.u){var k=t.dataset.u+'u',L=(d[k]||[]).filter(function(n){return n!==+t.value;});if(t.checked)L.push(+t.value);L.sort(function(a,b){return a-b;});d[k]=L;save();cnt();}});
 /* Zeichenflächen */
 var col='#111',pads={};
 dlg.querySelectorAll('canvas.ufpad').forEach(function(cv){var k=cv.dataset.pad,ctx=cv.getContext('2d'),strokes=(k==='sk'?d.sk:(k==='sa'?d.sa:d.sb))||[],cur=null;
  var paint=function(){ctx.clearRect(0,0,cv.width,cv.height);if(k==='sk'){ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle='#d5dbd8';for(var x=20;x<cv.width;x+=40)for(var y=20;y<cv.height;y+=40)ctx.fillRect(x,y,2,2);}
   strokes.forEach(function(s){ctx.strokeStyle=s.c||'#111';ctx.lineWidth=k==='sk'?4:5;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();s.p.forEach(function(p,i){if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);});if(s.p.length===1)ctx.lineTo(s.p[0][0]+0.1,s.p[0][1]);ctx.stroke();});};
  var pt=function(e){var r=cv.getBoundingClientRect();return [Math.max(0,Math.min(cv.width,Math.round((e.clientX-r.left)*cv.width/r.width))),Math.max(0,Math.min(cv.height,Math.round((e.clientY-r.top)*cv.height/r.height)))];};
  cv.addEventListener('pointerdown',function(e){e.preventDefault();cv.setPointerCapture(e.pointerId);cur={c:k==='sk'?col:'#0b1f5c',p:[pt(e)]};strokes.push(cur);paint();});
  cv.addEventListener('pointermove',function(e){if(!cur)return;cur.p.push(pt(e));paint();});
  var end=function(){if(!cur)return;cur=null;if(k==='sk')d.sk=strokes;else if(k==='sa')d.sa=strokes;else d.sb=strokes;save();};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  pads[k]={clear:function(){strokes.length=0;paint();end();save();},undo:function(){strokes.pop();paint();save();}};if(k==='sk')d.sk=strokes;else if(k==='sa')d.sa=strokes;else d.sb=strokes;paint();});
 dlg.addEventListener('click',async function(e){var b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-ufx')){dlg.remove();return;}
  if(b.dataset.yn){var p=b.dataset.yn.split('|');d[p[0]][p[1]]=d[p[0]][p[1]]===p[2]?'':p[2];b.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.yn.split('|')[2]===d[p[0]][p[1]]));});save();return;}
  if(b.dataset.col){col=b.dataset.col;b.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});return;}
  if(b.dataset.clr){pads[b.dataset.clr].clear();return;}if(b.dataset.undo){pads[b.dataset.undo].undo();return;}
  if(b.hasAttribute('data-ufdel')){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Wirklich alles leeren?';setTimeout(function(){b.dataset.sure='';b.textContent='Formular leeren';},4000);return;}var S0=ufLoad();delete S0.r[key];ufSave(S0);dlg.remove();ufOpen(key,lab,o);toast('Formular geleert.');return;}
  if(b.hasAttribute('data-ufpdf')){b.disabled=true;var t0=b.textContent;b.textContent='PDF wird erstellt …';try{var res=await ufPdf(rec);toast('Unfallbericht '+res+'.');}catch(err){toast('Das hat nicht geklappt: '+(err.message||err));}b.disabled=false;b.textContent=t0;}});
 dlg.addEventListener('keydown',function(e){if(e.key==='Escape')dlg.remove();});
 var f=dlg.querySelector('input');if(f)f.focus();}
/* Export: Werte in das Original-Formular schreiben */
async function ufPdf(rec){var d=rec.d,P0=await needLib('pdf'),r=await fetch('unfallbericht.pdf');if(!r.ok)throw new Error('Formularvorlage nicht erreichbar');
 var doc=await P0.PDFDocument.load(await r.arrayBuffer()),pg=doc.getPage(0),F=await doc.embedFont(P0.StandardFonts.Helvetica),B=await doc.embedFont(P0.StandardFonts.HelveticaBold),H=pg.getHeight(),ink=P0.rgb(0.05,0.1,0.35),RED=P0.rgb(0.85,0.1,0.1);
 var txt=function(s,x,yb,w,sz){s=wa(String(s||'').replace(/\s+/g,' ').trim());if(!s)return;sz=sz||8;while(sz>5&&F.widthOfTextAtSize(s,sz)>w)sz-=0.25;while(s.length>1&&F.widthOfTextAtSize(s,sz)>w)s=s.slice(0,-1);pg.drawText(s,{x:x,y:H-yb,size:sz,font:F,color:ink});};
 var lines=function(s,x,ys,w,sz){var words=wa(String(s||'')).replace(/\s+/g,' ').trim().split(' '),L=[],cur='';sz=sz||7.5;words.forEach(function(wd){var t=cur?cur+' '+wd:wd;if(F.widthOfTextAtSize(t,sz)>w&&cur){L.push(cur);cur=wd;}else cur=t;});if(cur)L.push(cur);
  if(L.length>ys.length){L=L.slice(0,ys.length);L[L.length-1]+=' …';}L.forEach(function(l,i){txt(l,x,ys[i],w,sz);});};
 var X=function(cx,cy){pg.drawText('X',{x:cx-2.7,y:H-cy-2.9,size:8.5,font:B,color:ink});};
 var dfmt=function(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');return m?m[3]+'.'+m[2]+'.'+m[1]:(v||'');};
 var g=d.g||{};txt(dfmt(g.datum),18,52,78);txt(g.zeit,101,52,45);txt(g.ort,155,52,205);
 if(g.verl==='nein')X(405,49.5);if(g.verl==='ja')X(453.8,49.5);if(g.sfz==='nein')X(66.4,90);if(g.sfz==='ja')X(91.4,90);if(g.sgg==='nein')X(170.3,90);if(g.sgg==='ja')X(193.6,90);
 (function(){var w=wa(String(g.zeugen||'')).replace(/\s+/g,' ').trim().split(' '),L=[],cur='',W=[222,364,364],sz=7.5;w.forEach(function(wd){var t=cur?cur+' '+wd:wd;if(F.widthOfTextAtSize(t,sz)>W[Math.min(L.length,2)]&&cur){L.push(cur);cur=wd;}else cur=t;});if(cur)L.push(cur);L.slice(0,3).forEach(function(l,i){txt(l,i?218:360,[68.5,80.5,92.5][i],W[i],sz);});})();
 ['a','b'].forEach(function(sc){var v=d[sc]||{},dx=sc==='a'?0:375.6;
  UFV.forEach(function(f){txt(v[f[0]],+f[2]+dx,+f[3],+f[4]);});
  if(v.vers==='nein')X(123.6+dx,447);if(v.vers==='ja')X(148.6+dx,447);
  (d[sc+'u']||[]).forEach(function(n){X(sc==='a'?220:375,UFSY[n-1]);});
  var c=(d[sc+'u']||[]).length;if(c)pg.drawText(String(c),{x:(sc==='a'?224:370.5)-(c>9?5:2.6),y:H-496,size:11,font:B,color:ink});
  lines(v.dmg,sc==='a'?17:475,[731,745,759],sc==='a'?100:100,7.5);lines(v.bem,sc==='a'?17:407,[792,805,818],sc==='a'?168:168,7.5);
  if(v.side){var P=UFPIC[v.pic||'pkw'],cx=P.x+(sc==='a'?0:455),cy=P.y,s=v.side,ex=cx+(/r/.test(s)?P.w/2:/l/.test(s)?-P.w/2:0),ey=cy+(/v/.test(s)?-P.h/2:/h/.test(s)?P.h/2:0),vx=ex-cx,vy=ey-cy,len=Math.sqrt(vx*vx+vy*vy)||1,ux=vx/len,uy=vy/len,sx=ex+ux*16,sy=ey+uy*16;
   pg.drawLine({start:{x:sx,y:H-sy},end:{x:ex+ux*2,y:H-(ey+uy*2)},thickness:1.8,color:RED});var ax=ex+ux*1,ay=ey+uy*1,px=-uy,py=ux;
   pg.drawSvgPath('M '+ax+' '+ay+' L '+(ax+ux*6+px*3.2)+' '+(ay+uy*6+py*3.2)+' L '+(ax+ux*6-px*3.2)+' '+(ay+uy*6-py*3.2)+' Z',{x:0,y:H,color:RED});}});
 var drawStrokes=async function(strokes,cw,ch,x,yt,w,h,thick){if(!strokes||!strokes.length)return;var sc=Math.min(w/cw,h/ch),ox=x+(w-cw*sc)/2,oy=yt+(h-ch*sc)/2;
  strokes.forEach(function(s){var col=s.c==='#1e4fa8'?P0.rgb(0.12,0.31,0.66):s.c==='#e09a00'?P0.rgb(0.88,0.6,0):P0.rgb(0.05,0.06,0.1),p=s.p;if(p.length===1)p=[p[0],[p[0][0]+0.5,p[0][1]]];
   for(var i=1;i<p.length;i++)pg.drawLine({start:{x:ox+p[i-1][0]*sc,y:H-(oy+p[i-1][1]*sc)},end:{x:ox+p[i][0]*sc,y:H-(oy+p[i][1]*sc)},thickness:thick,color:col,lineCap:P0.LineCapStyle?P0.LineCapStyle.Round:undefined});});};
 await drawStrokes(d.sk,1011,504,131,596,335,166,1.2);await drawStrokes(d.sa,600,240,197,787,96,38,1);await drawStrokes(d.sb,600,240,299,787,96,38,1);
 doc.setTitle('Verkehrsunfallbericht '+(d.a&&d.a.fz_kz||''));
 var fn='Unfallbericht-'+String((d.a&&d.a.fz_kz)||'Fahrzeug').replace(/[^\wäöüÄÖÜß-]+/g,'-')+'-'+(g.datum||'')+'.pdf';
 return await rbDeliver(new Blob([await doc.save()],{type:'application/pdf'}),fn,true);}
/* Button an jedem Fahrzeug */
var _ufFz=drawFz;drawFz=function(){_ufFz.apply(this,arguments);document.querySelectorAll('#fzedit .fzt .fzdel').forEach(function(el){if(el.querySelector('button[data-accident-open]'))return;var b=document.createElement('button');b.type='button';b.className='mini ufbtn';b.setAttribute('data-accident-open','vehicle');
  b.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/></svg>Verkehrsunfall';el.insertBefore(b,el.firstChild);});};
document.addEventListener('click',function(e){var b=e.target.closest('button[data-accident-open]');if(!b)return;e.preventDefault();e.stopPropagation();var tr=b.closest('[data-t]');
 if(tr){var t=tr.dataset.t,i=+tr.dataset.i,o=Object.assign({t:t},(S.fz[t]||[])[i]||{});ufOpen(ufKey(t,i),tr.dataset.lab+(o.kz?' · '+o.kz:''),o);}else ufOpen('frei','',null);},true);
/* Eintrag bei den Infoseiten */
var _ufInf=drawInfos;drawInfos=function(){_ufInf.apply(this,arguments);var h=$('iedit');if(!h||h.querySelector('.ufinfo'))return;var d2=document.createElement('div');d2.className='ufinfo';
 d2.innerHTML='<span class="stdot">'+i2('doc')+'</span><span class="stt"><b>Verkehrsunfallbericht</b><span class="small mute">Europäisches Formular als Maske. Am schnellsten über den Knopf „Verkehrsunfall“ am jeweiligen Fahrzeug.</span></span><button type="button" class="mini" data-accident-open="free">Formular öffnen</button>';h.insertBefore(d2,h.firstChild);};
try{drawFz();drawInfos();}catch(e){}

/* ===== Jahresarchiv: Abrechnung, Päckchen, Etappen und Hotels ohne Personendaten, verschlüsselt in der Datenbank (rb_archiv).
   Zum Jahreswechsel: erst archivieren, dann Personen- und Fahrzeugdaten löschen und die Abrechnung leeren. ===== */
var JAK='roadbook-archivkey',JAC='roadbook-jarch',JAY='roadbook-jahr';
function jaKey(){var k=null;try{k=JSON.parse(localStorage.getItem(JAK)||'null');}catch(e){}if(!k||!/^[0-9a-f]{64}$/.test(k.t||'')||!/^[0-9a-f]{64}$/.test(k.k||'')){k={t:rbHex(rbRand(32)),k:rbHex(rbRand(32))};try{localStorage.setItem(JAK,JSON.stringify(k));localResult('Archivschlüssel',true);}catch(e){localResult('Archivschlüssel',false);throw Error('Archivschlüssel konnte nicht gespeichert werden.');}}return k;}
function jaKeyStr(){var k=jaKey();return 'WPK-ARCHIV-'+k.t+'.'+k.k;}
function jaCache(){try{return JSON.parse(localStorage.getItem(JAC)||'[]')||[];}catch(e){return [];}}
function jaCacheSet(L){try{localStorage.setItem(JAC,JSON.stringify(L));return localResult('Archiv',true);}catch(e){return localResult('Archiv',false);}}
async function jaAes(){return crypto.subtle.importKey('raw',rbUnhex(jaKey().k),'AES-GCM',false,['encrypt','decrypt']);}
async function jaEnc(o){var iv=rbRand(12),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},await jaAes(),new TextEncoder().encode(JSON.stringify(o)))),a=new Uint8Array(12+ct.length);a.set(iv,0);a.set(ct,12);return 'v1:'+rbB64(a);}
async function jaDec(s){var b=atob(String(s).replace(/^v1:/,'')),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},await jaAes(),u.slice(12));return JSON.parse(new TextDecoder().decode(pt));}
async function jaId(y,reg,tour){var d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(jaKey().t+'|'+y+'|'+reg+'|'+tour));return rbHex(new Uint8Array(d)).slice(0,32);}
/* Momentaufnahme ohne Namen, Kennzeichen, Telefonnummern */
function jaSnap(yForce){var y=yForce||+(String(S.date||'').slice(0,4))||new Date().getFullYear(),reg=regionOf()||'',tour=S.tour==='*'?'Alle Touren':(S.tour||'');
 var rows=(ab.rows||[]).map(function(r){var e=abEur(r);return {d:r.datum||'',a:r.art||'Sonstiges',b:'',v:parseFloat(String(r.betrag).replace(',','.'))||0,c:curOf(r),e:e==null?null:Math.round(e*100)/100,t:rTours(r).join(', ')};});
 var byArt={},sum=0;rows.forEach(function(r){if(r.e!=null){byArt[r.a]=(byArt[r.a]||0)+r.e;sum+=r.e;}});
 var pk={};try{var c=jvCur();pk={total:c.pk||0,cat:c.cat||{},km:c.km||0,fz:c.fz||0};}catch(e){}
 var fz={pkw:num(S.pkw),lkw:num(S.lkw),bus:num(S.bus)};
 var et=[];try{et=fpStages().filter(function(s){return s.trip!=='rueck'||num(s.km)>0;}).map(function(s){return {r:s.trip==='rueck'?1:0,n:s.n,von:s.from,nach:s.to,km:Math.round(num(s.km)),min:Math.round(num(s.min)),dep:s.dep?new Date(s.dep).toISOString():''};});}catch(e){}
 var ho=(S.unterkuenfte||[]).filter(function(u){return uVis(u);}).map(function(u){var Z=u.zimmer||[],pers=0;Z.forEach(function(z){pers+=(z.p1?1:0)+(z.typ!=='EZ'&&z.p2?1:0);});var n=u.von&&u.bis?Math.max(0,Math.round((new Date(u.bis)-new Date(u.von))/864e5)):0;
  var ort=String(u.addr||'').split(',').slice(-2).join(',').trim();return {name:u.name||'',art:u.art||'',ort:/^-?\d+(\.\d+)?\s*,\s*-?\d/.test(ort)?'':ort.slice(0,60),von:u.von||'',bis:u.bis||'',naechte:n,dz:Z.filter(function(z){return z.typ!=='EZ';}).length,ez:Z.filter(function(z){return z.typ==='EZ';}).length,pers:pers};});
 var km={h:0,r:0};et.forEach(function(e){km[e.r?'r':'h']+=e.km;});
 return {distributed:brStats().ab,fuelLitres:Math.round(brStats().lit*100)/100,y:y,reg:reg,tour:tour,at:new Date().toISOString(),abr:{rows:rows,byArt:byArt,sum:Math.round(sum*100)/100,vor:parseFloat(String(ab.vorschuss||'').replace(',','.'))||0},pk:pk,fz:fz,et:et,km:km,ho:ho,
  pers:(function(){var n=0;['pkw','lkw','bus'].forEach(function(t){(S.fz[t]||[]).forEach(function(o){if(o)n+=(o.leiter?1:0)+splitNames(o.crew||'').length;});});return n;})()};}
function jaHasData(s){return s.abr.rows.length||s.pk.total||s.et.length||s.ho.length;}
function jaLocal(s){
 const items=jaCache(),old=items.find(x=>x.localOnly&&x.y===s.y&&x.reg===s.reg&&x.tour===s.tour);
 s.id=old?.id||'local-'+rid();s.localOnly=true;s.sync=0;
 if(!jaCacheSet([s,...items.filter(x=>x.id!==s.id)]))throw Error('Archivspeicher voll');
 return s;
}
async function jaUpload(s){
 const token=jaKey().t,id=await jaId(s.y,s.reg,s.tour),data={...s,id,sync:1};delete data.localOnly;
 const encrypted=await jaEnc(data);
 if(jaKey().t!==token)throw Error('Schlüssel geändert');
 const saved=await rbRpc('rb_archiv_speichern',{p_token:token,p_id:id,p_jahr:s.y,p_inhalt:encrypted});
 if(saved!==id||jaKey().t!==token)throw Error('Keine Bestätigung');
 const current=jaCache();
 if(!jaCacheSet([data,...current.filter(x=>x.id!==id&&!(x.id===s.id&&x.at===s.at))]))throw Error('Lokaler Speicher voll');
 return id;
}
async function removeArchiveEntry(id){
 var items=jaCache(),item=items.find(function(x){return x.id===id;});
 if(!item)return false;
 if(item.localOnly&&id.startsWith('local-'))return jaCacheSet(items.filter(x=>x.id!==id));
 var result=await rbRpc('rb_archiv_loeschen',{p_token:jaKey().t,p_id:id});
 if(result!==true&&!(result===false&&!item.sync))return false;
 return jaCacheSet(jaCache().filter(function(x){return x.id!==id;}));
}
async function jaPull(){var R=await rbRpc('rb_archiv_laden',{p_token:jaKey().t}),out=[];for(var i=0;i<(R||[]).length;i++){try{var o=await jaDec(R[i].inhalt);o.id=R[i].id;o.sync=1;out.push(o);}catch(e){throw Error('Archiveintrag konnte nicht entschlüsselt werden. Lokaler Stand bleibt erhalten.');}}
 var loc=jaCache().filter(function(x){return !x.sync;});
 out=out.filter(function(x){return !loc.some(function(o){return o.id===x.id;});});out.push(...loc);
 out.sort(function(a,b){return a.y-b.y||String(a.reg+a.tour).localeCompare(b.reg+b.tour);});jaCacheSet(out);return out;}
/* Jahreswechsel */
async function jaRollover(){var cy=new Date().getFullYear(),ly=0;try{ly=+localStorage.getItem(JAY)||0;}catch(e){}if(!ly){try{localStorage.setItem(JAY,String(cy));}catch(e){}return;}if(cy<=ly)return;
 var s=jaSnap(+(String(S.date||'').slice(0,4))||ly);var archived=false;if(jaHasData(s)){try{jaLocal(s);archived=true}catch(e){toast('Lokale Archivierung fehlgeschlagen. Speicher prüfen.')}}
 try{if(S.mf)mfWipe();}catch(e){}
 ['pkw','lkw','bus'].forEach(function(t){(S.fz[t]||[]).forEach(function(o){if(o){o.leiter='';o.crew='';o.kz='';}});});S.ohneFz=[];
 (S.unterkuenfte||[]).forEach(function(u){(u.zimmer||[]).forEach(function(z){z.p1='';z.p2='';});});
 S.kontakte=[{rolle:'',name:'',tel:''}];S.beitrList=[];
 await purgeReceiptDrafts();var bl=(ab.belege||[]).map(function(b){return b.id;});ab.rows=[];ab.belege=[];ab.finance={};ab.name='';ab.iban='';ab.vorschuss='';ab.fn=[];abSave();for(var i=0;i<bl.length;i++){try{await bDel(bl[i]);}catch(e){}}
 try{localStorage.setItem(JAY,String(cy));}catch(e){}
 S.centres=[];const cleared=[];for(const a of S.abgaben){if(a.centre||a.proof||(a.fotos||[]).some(f=>f.centre)){for(const f of a.fotos||[])delete f.centre;delete a.centre;delete a.proof;cleared.push('abgabe:'+a.id)}}S.aufgaben=[];S.zeitbuch={};S.umladen=[];touch('bestand',...cleared,'mitfahrer','fahrzeuge','unterkunft','konvoi','beitraege','aufgaben','zeitbuch','umladen');pulseBin=[];pulseLog=[];try{initAll();}catch(e){}
 toast((archived?'Das Jahr '+s.y+' ist lokal archiviert. ':'')+'Personen- und Fahrzeugdaten sowie die Abrechnung wurden für '+cy+' geleert.');}
/* Ansicht in den Einstellungen */
function jaFmt(v){return (Math.round(v)||0).toLocaleString('de-DE');}
function jaRender(L){var host=$('jarch');if(!host)return;if(!canEdit('bericht')){host.textContent='Das Jahresarchiv steht nur der Planung zur Verfügung.';return}var cy=+(String(S.date||'').slice(0,4))||new Date().getFullYear();
 var head=(canEdit('bericht')?'<button type="button" data-privacy-control>Datenschutz & Web-Freigaben prüfen</button>':'')+'<p class="small" style="margin-top:8px">Speichert u. a. Beträge, Mengen, Etappen und Hotels zunächst auf diesem Gerät. Nur „Verschlüsselt hochladen“ sendet den ausgewählten Stand an Supabase. „Serverstände laden“ ruft gespeicherte Stände ab.</p>'
  +'<details class="jawas"><summary>Was wird wann geleert?</summary><ul class="small"><li><b>Beim ersten Start nach erkanntem Jahreswechsel</b> versucht die App eine Archivierung. Anschließend werden Mitfahrerliste, Namen und Kennzeichen an den Fahrzeugen, Zimmerbelegung, Ansprechpartner, Aufgaben, Einrichtungen, Empfangsbestätigungen und die Abrechnung samt Belegen geleert. Abgaben, Fotos und Tankdaten können erhalten bleiben. Strecke, Hotels und Fahrzeuganzahl bleiben als Vorlage.</li><li><b>„Roadbook leeren“</b> (oben): für einen neuen Konvoi im selben Jahr. Löscht die Planung, behält Infoseiten, Ansprechpartner, Checklisten und das Archiv.</li><li><b>„Neue Abrechnung beginnen“</b> (unter Ausgaben): setzt die aktuelle Abrechnung zurück. Gerätekopien und Exporte gesondert prüfen.</li></ul></details>'
  +'<div class="jaact"><button type="button" class="mini primary" data-ja="snap">'+cy+' lokal archivieren</button><button type="button" class="mini" data-ja="pull">Serverstände laden</button><button type="button" class="mini" data-ja="key">Archiv-Schlüssel</button></div><div id="jamsg" class="small" role="status"></div>';
 if(!L.length){host.innerHTML=head+'<p class="mute small">Noch keine Jahre im Archiv.</p>';return;}
 var cols=L.map(function(s){return '<th scope="col">'+s.y+'<small>'+esc([s.reg,s.tour].filter(Boolean).join(' · '))+'</small></th>';}).join(''),arten={};L.forEach(function(s){Object.keys(s.abr.byArt||{}).forEach(function(a){arten[a]=1;});});
 var row=function(lab,f,cls){return '<tr'+(cls?' class="'+cls+'"':'')+'><th scope="row">'+lab+'</th>'+L.map(function(s){var v=f(s);return '<td>'+(v==null||v===''?'–':v)+'</td>';}).join('')+'</tr>';};
 var nights=function(s){return s.ho.reduce(function(a,h){return a+h.naechte;},0);};
 var tb=row('Päckchen gesamt',function(s){return jaFmt(s.pk.total);},'jak')
  +Object.keys(L.reduce(function(a,s){Object.keys(s.pk.cat||{}).forEach(function(k){a[k]=1;});return a;},{})).map(function(k){return row('· '+esc(k),function(s){return s.pk.cat&&s.pk.cat[k]?jaFmt(s.pk.cat[k]):'';});}).join('')
  +row('Fahrzeuge (Pkw / Lkw / Bus)',function(s){return s.fz.pkw+' / '+s.fz.lkw+' / '+s.fz.bus;})+row('Mitfahrende',function(s){return s.pers||'';})
  +row('Etappen Hin / Rück',function(s){return s.et.filter(function(e){return !e.r;}).length+' / '+s.et.filter(function(e){return e.r;}).length;},'jak')+row('Kilometer Hin',function(s){return jaFmt(s.km.h)+' km';})+row('Kilometer Rück',function(s){return s.km.r?jaFmt(s.km.r)+' km':'';})
  +row('Fahrzeit Hin',function(s){var m=s.et.filter(function(e){return !e.r;}).reduce(function(a,e){return a+e.min;},0);return m?Math.floor(m/60)+' h '+(m%60)+' min':'';})
  +row('Hotels / Nächte',function(s){return s.ho.length+' / '+nights(s);},'jak')+row('Zimmer (DZ / EZ)',function(s){var d=0,e=0;s.ho.forEach(function(h){d+=h.dz;e+=h.ez;});return d+' / '+e;})
  +row('Abrechnung gesamt',function(s){return eurf(s.abr.sum);},'jak')+Object.keys(arten).sort().map(function(a){return row('· '+esc(a),function(s){return s.abr.byArt&&s.abr.byArt[a]?eurf(s.abr.byArt[a]):'';});}).join('')
  +row('Kosten je Päckchen',function(s){return s.pk.total&&s.abr.sum?eurf(s.abr.sum/s.pk.total):'';})+row('Kosten je km (Hin + Rück)',function(s){var k=s.km.h+s.km.r;return k&&s.abr.sum?eurf(s.abr.sum/k):'';});
 var det=L.map(function(s){return '<details class="jadet"><summary>'+s.y+' · '+esc([s.reg,s.tour].filter(Boolean).join(' · '))+(s.sync?'':' <span class="badge">lokaler Stand</span>')+'</summary>'
  +(s.et.length?'<h4>Etappen</h4><table class="jat"><tbody>'+s.et.map(function(e){return '<tr><td>'+(e.r?'Rück':'Hin')+' '+e.n+'</td><td>'+esc(e.von)+' → '+esc(e.nach)+'</td><td>'+jaFmt(e.km)+' km</td><td>'+(e.min?Math.floor(e.min/60)+':'+String(e.min%60).padStart(2,'0')+' h':'')+'</td></tr>';}).join('')+'</tbody></table>':'')
  +(s.ho.length?'<h4>Hotels</h4><table class="jat"><tbody>'+s.ho.map(function(h){return '<tr><td>'+esc(h.name||h.art||'Unterkunft')+'</td><td>'+esc(h.ort)+'</td><td>'+(h.von?dde(h.von):'')+(h.bis?' – '+dde(h.bis):'')+'</td><td>'+h.naechte+' N. · '+h.dz+' DZ · '+h.ez+' EZ</td></tr>';}).join('')+'</tbody></table>':'')
  +(s.abr.rows.length?'<h4>Abrechnung</h4><table class="jat"><tbody>'+s.abr.rows.map(function(r){return '<tr><td>'+(r.d?dde(r.d):'')+'</td><td>'+esc(r.a)+'</td><td>'+esc(r.b)+'</td><td>'+(r.v||0).toLocaleString('de-DE',{minimumFractionDigits:2})+' '+esc(r.c)+'</td><td>'+eurf(r.e)+'</td></tr>';}).join('')+'</tbody></table>':'')
  +'<div class="jaact">'+(!s.sync?'<button type="button" class="mini" data-ja="send" data-id="'+esc(s.id)+'">Verschlüsselt hochladen</button>':'')+'<button type="button" class="mini danger" data-ja="del" data-id="'+esc(s.id)+'">'+(s.localOnly?'Lokalen Stand löschen':'Aus dem Archiv löschen')+'</button></div></details>';}).join('');
 host.innerHTML=head+'<div class="jawrap"><table class="jacmp"><thead><tr><th></th>'+cols+'</tr></thead><tbody>'+tb+'</tbody></table></div>'+det;}
async function jaDraw(pull){var L=jaCache();jaRender(L);if(!pull)return;try{L=await jaPull();jaRender(L);}catch(e){var m=$('jamsg');if(m)m.textContent='Datenbank gerade nicht erreichbar, angezeigt wird der Stand auf diesem Gerät.';}}
(function(){var p=$('btnCopy');p=p&&p.closest('.panel');if(!p||$('jarch'))return;var d=document.createElement('div');d.className='jasec';d.innerHTML='<h3 class="mauth">Jahresarchiv und Vergleich</h3><div id="jarch"></div>';p.appendChild(d);
 d.addEventListener('click',async function(e){var b=e.target.closest('[data-ja]');if(!b||!canEdit('bericht'))return;var m=$('jamsg'),a=b.dataset.ja;
  if(a==='snap'){const snap=jaSnap();if(!jaHasData(snap)){m.textContent='Noch keine Daten.';return}
   try{jaLocal(snap);jaRender(jaCache());$('jamsg').textContent='Lokal archiviert. Erneutes Archivieren derselben Tour im selben Jahr ersetzt diesen lokalen Stand.'}catch{m.textContent='Lokale Archivierung fehlgeschlagen. Speicher prüfen.'}return}
  if(a==='send'){
   const snap=jaCache().find(x=>x.id===b.dataset.id&&!x.sync);
   if(!snap||!confirm('Diesen Jahresstand mit Kosten, Etappen und Hotels verschlüsselt an Supabase senden? Ein vorhandener Serverstand derselben Tour und desselben Jahres wird ersetzt.'))return;
   b.disabled=true;try{await jaUpload(snap);jaRender(jaCache());$('jamsg').textContent='Upload bestätigt.'}catch{b.disabled=false;m.textContent='Abgleich nicht bestätigt. Lokalen Stand und Verbindung prüfen.'}return}

  if(a==='pull'){m.textContent='Wird geladen …';await jaDraw(true);var m2=$('jamsg');if(m2&&!m2.textContent)m2.textContent='Aktuell.';return;}
  if(a==='key'){var k=jaKeyStr();m.innerHTML='Mit diesem Schlüssel öffnest du dein Archiv auf einem anderen Gerät. Gut aufbewahren und nicht weitergeben.<code class="jakey">'+esc(k)+'</code><span class="jaact"><button type="button" class="mini" data-ja="copy">Kopieren</button><button type="button" class="mini" data-ja="use">Anderen Schlüssel verwenden</button></span>';return;}
  if(a==='copy'){try{await navigator.clipboard.writeText(jaKeyStr());toast('Archiv-Schlüssel kopiert.');}catch(err){toast('Bitte den Schlüssel markieren und kopieren.');}return;}
  if(a==='use'){m.insertAdjacentHTML('beforeend','<div class="row jause"><input id="jakin" placeholder="WPK-ARCHIV-…" aria-label="Archiv-Schlüssel einfügen"><button type="button" class="mini primary" data-ja="set">Übernehmen</button></div>');$('jakin').focus();return;}
  if(a==='set'){if(jaCache().some(x=>!x.sync)){toast('Vor dem Schlüsselwechsel lokale Archivstände hochladen oder einzeln löschen.');return}var v=String($('jakin').value||'').trim(),mm=/^WPK-ARCHIV-([0-9a-f]{64})\.([0-9a-f]{64})$/.exec(v);if(!mm){toast('Der Schlüssel ist unvollständig.');return;}try{localStorage.setItem(JAK,JSON.stringify({t:mm[1],k:mm[2]}));}catch(err){toast('Schlüssel konnte nicht gespeichert werden.');return}jaCacheSet([]);await jaDraw(true);toast('Archiv verbunden.');return;}
  if(a==='del'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Wirklich endgültig löschen?';setTimeout(function(){b.dataset.sure='';b.textContent='Aus dem Archiv löschen';},4000);return;}
   b.disabled=true;
   try{if(!await removeArchiveEntry(b.dataset.id))throw Error('Keine Bestätigung');
    jaRender(jaCache());toast('Aus dem Archiv gelöscht.');
   }catch(err){b.disabled=false;b.dataset.sure='';b.textContent='Aus dem Archiv löschen';m.textContent='Löschung nicht bestätigt. Bitte das Archiv aktualisieren und den Stand prüfen.';}}});
 jaDraw(false);})();
var _jaOpen=openPanel;openPanel=function(pid){var r=_jaOpen.apply(this,arguments);if(pid==='einst')jaDraw(false);return r;};
setTimeout(function(){jaRollover().catch(function(){});},2500);

/* Jahresvergleich im Abschlussbericht liest das Jahresarchiv mit */
function jaAsJv(){return jaCache().map(function(s){var t=s.tour==='Alle Touren'||!s.tour?'*':s.tour;return {y:s.y,k:(s.reg||'')+'|'+t,tour:s.tour,pk:(s.pk&&s.pk.total)||0,km:((s.km&&s.km.h)||0)+((s.km&&s.km.r)||0)||(s.pk&&s.pk.km)||0,fz:s.fz?(s.fz.pkw||0)+(s.fz.lkw||0)+(s.fz.bus||0):0,mf:s.pers||0,tage:0,cat:(s.pk&&s.pk.cat)||{},ja:1};});}
jvS=function(){if(!Array.isArray(S.archiv))S.archiv=[];var A=S.archiv.slice();jaAsJv().forEach(function(j){if(!A.some(function(r){return r.y===j.y&&(!r.k||r.k===j.k);}))A.push(j);});return A;};
var _jaJvSnap=jvSnap;jvSnap=function(){var r=_jaJvSnap.apply(this,arguments);try{var s=jaSnap();if(jaHasData(s))jaLocal(s);}catch(e){}return r;};

/* ===== Ein Umfang für Export, Beiträge, Ausgaben, Tankprotokoll, Kostenübersicht und Abschlussbericht ===== */
var GSK='roadbook-umfang',GSP={pdf:1,beitraege:1,auslagen:1,tank:1,kosten:1,bericht:1};
function gsFromPlan(){if(bTourSel())return {m:'tour',L:[]};var L=tourSelL();return L&&L.length?{m:'sel',L:L.slice()}:{m:'land',L:[]};}
function gsNorm(o){o=Object.assign({m:'tour',L:[]},o||{});if(o.m==='tour'&&!bTourSel())o.m='land';if(o.m==='sel'&&!(o.L||[]).length)o.m=bTourSel()?'tour':'land';return o;}
function gsRaw(){var o=null;try{o=JSON.parse(localStorage.getItem(GSK)||'null');}catch(e){}return o;}
function gsGet(){return gsNorm(gsRaw()||gsFromPlan());}
function gsTours(){var r=regionOf(),L=(typeof mfToursOf==='function'?mfToursOf(r):(TOURS[r]||[])).slice();return L;}
function gsTxt(o){var r=regionOf();if(!r)return 'Noch kein Land gewählt';return o.m==='tour'?'Tour '+tourDisplay(S.tour):o.m==='land'?'Alle Touren '+r:(o.L.length===1?'Tour ':'Touren ')+o.L.map(tourDisplay).join(', ');}
function gsApply(o,quiet,keep){if(!regionOf())return gsNorm(o);if(keep!==false){try{localStorage.setItem(GSK,JSON.stringify(o));}catch(e){}}o=gsNorm(o);
 try{if(ab.scope!==o.m||(o.m==='sel'&&String(ab.scopeTours)!==String(o.L))){ab.scope=o.m;if(o.m==='sel')ab.scopeTours=o.L.slice();abSave();}}catch(e){}
 try{bAll=o.m!=='tour';tkAll=o.m!=='tour';}catch(e){}
 try{var kv=o.m==='tour'?false:o.m;if(PDFO.kv!==kv||(o.m==='sel'&&String(PDFO.kvSel)!==String(o.L))){PDFO.kv=kv;if(o.m==='sel')PDFO.kvSel=o.L.slice();pdfSave();}}catch(e){}
 try{var B=S.bericht||(S.bericht={});if(B.scope!==o.m||(o.m==='sel'&&String(B.stours)!==String(o.L))){B.scope=o.m;if(o.m==='sel')B.stours=o.L.slice();if(!quiet)touch('bericht');}}catch(e){}
 if(!quiet){if(APP.pid==='beitraege')bEnsureRegion(o);gsRedraw();}return o;}
function gsRedraw(){var p=APP.pid;try{if(p==='auslagen'||p==='kosten')drawAbr();}catch(e){}try{if(p==='beitraege')drawBeitr();}catch(e){}try{if(p==='tank')drawTank();}catch(e){}try{if(p==='bericht')drawBericht();}catch(e){}
 try{if(p==='pdf'){kvDraw();rbLinkDraw();pdfDrawOpts&&pdfDrawOpts();}}catch(e){}try{dashRefresh&&dashRefresh();}catch(e){}gsBar(p);}
function gsBar(pid){if(!GSP[pid])return;var x=itemOf(pid);if(!x||!x.it.el)return;var el=x.it.el,b=el.querySelector(':scope > .gsbar');if(!regionOf()){if(b)b.remove();return;}
 if(!b){b=document.createElement('div');b.className='gsbar';var h=el.querySelector(':scope > h2');if(h)h.after(b);else el.prepend(b);}
 var o=gsGet();b.innerHTML='<span class="gsl">Für</span><b>'+esc(gsTxt(o))+'</b><button type="button" class="mini" data-gs>Ändern</button>';}
function gsSheet(){var o=gsGet(),T=gsTours(),r=regionOf();document.querySelectorAll('.gsdlg').forEach(function(x){x.remove();});
 var d=document.createElement('div');d.className='gsdlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Für welche Touren');
 var opt=function(v,t,s){return '<label class="gsopt"><input type="radio" name="gsm" value="'+v+'"'+(o.m===v?' checked':'')+'><span><b>'+esc(t)+'</b><small>'+esc(s)+'</small></span></label>';};
 d.innerHTML='<div class="gsin"><div class="gshd"><b>Für welche Touren?</b><button type="button" class="mini" data-gsx>Schließen</button></div>'
  +'<p class="small mute">Gilt zusammen für Export, Mitfahrerbeiträge, Ausgaben, Tankprotokoll, Kostenübersicht und Abschlussbericht. Die Planung selbst wählst du unter „Konvoi und Deckblatt“.</p>'
  +(bTourSel()?opt('tour','Tour '+S.tour,'Nur deine Tour'):'')+opt('land','Alle Touren '+r,'Gemeinsam für das ganze Land')+(T.length>1?opt('sel','Auswahl','Bestimmte Touren ankreuzen'):'')
  +'<div class="gssel"'+(o.m==='sel'?'':' hidden')+'>'+T.map(function(t){return '<label class="chk"><input type="checkbox" value="'+esc(t)+'"'+((o.m==='sel'?o.L:(bTourSel()?[S.tour]:[])).indexOf(t)>=0?' checked':'')+'><span>'+esc(tourDisplay(t))+'</span></label>';}).join('')+'</div>'
  +'<button type="button" class="primary gsok">Übernehmen</button></div>';
 document.body.appendChild(d);var c=d.querySelector('input:checked');if(c)c.focus();
 d.addEventListener('change',function(e){if(e.target.name==='gsm')d.querySelector('.gssel').hidden=e.target.value!=='sel';});
 d.addEventListener('click',function(e){if(e.target===d||e.target.closest('[data-gsx]')){d.remove();return;}if(!e.target.closest('.gsok'))return;
  var m=(d.querySelector('input[name=gsm]:checked')||{}).value||'land',L=[].map.call(d.querySelectorAll('.gssel input:checked'),function(i){return i.value;});
  if(m==='sel'&&!L.length){toast('Bitte mindestens eine Tour ankreuzen.');return;}d.remove();var n=gsApply({m:m,L:L});toast('Gilt jetzt für: '+gsTxt(n));});
 d.addEventListener('keydown',function(e){if(e.key==='Escape')d.remove();});}
document.addEventListener('click',function(e){if(e.target.closest('[data-gs]')){e.preventDefault();gsSheet();}});
/* Planung „Eine Tour / Alle Touren / Auswahl“ ändern: Umfang folgt */
document.addEventListener('click',function(e){if(!e.target.closest('#tsbox [data-ts],#tsbox input'))return;setTimeout(function(){gsApply(gsFromPlan(),true);},120);},true);
document.addEventListener('change',function(e){if(e.target.id==='tour'||e.target.id==='region')setTimeout(function(){gsApply(gsFromPlan(),true);},150);});
var _gsO=openPanel;openPanel=function(pid){if(GSP[pid])try{var scope=gsApply(gsGet(),true,false);if(pid==='beitraege'){if(scope.m==='sel'||(scope.m==='land'&&bTourSel()))bEnsureRegion(scope,true);drawBeitr();}}catch(e){}return _gsO.apply(this,arguments);};
var _gsX=xOpen;xOpen=function(pid){_gsX.apply(this,arguments);try{gsBar(pid);}catch(e){}};


/* ===== Oberfläche straffen: Abfahrt in „Strecke“ als Zusammenfassung ===== */
function tdDep(head,dateId,timeId,lab){var h=$(head);if(!h)return;var g=h.querySelector('.g');if(!g)return;var sm=h.querySelector('.tdsum');
 if(!sm){sm=document.createElement('div');sm.className='tdsum';h.insertBefore(sm,g);sm.addEventListener('click',function(e){if(!e.target.closest('[data-tdedit]'))return;h.classList.add('tdopen');var i=$(dateId);if(i)i.focus();});}
 var d=$(dateId).value,t=$(timeId).value,open=h.classList.contains('tdopen')||!d||h.contains(document.activeElement)&&document.activeElement!==sm.querySelector('button');
 if(!d){h.classList.add('tdopen');sm.innerHTML='';return;}
 sm.innerHTML='<span><small>'+lab+'</small><b>'+esc(dde(d)+(t?', '+t+' Uhr':''))+'</b></span><button type="button" class="mini" data-tdedit>Ändern</button>';if(!open)h.classList.remove('tdopen');}
function tdDepAll(){try{tdDep('hkhead','hdate','htime','Abfahrt Hinfahrt');tdDep('rkhead','rdate','rtime','Abfahrt Rückfahrt');}catch(e){}}
var _tdHk=hkFill;hkFill=function(){_tdHk.apply(this,arguments);tdDepAll();};
var _tdRk=rkFill;rkFill=function(){_tdRk.apply(this,arguments);tdDepAll();};
document.addEventListener('focusout',function(e){var h=e.target.closest&&e.target.closest('#hkhead,#rkhead');if(!h)return;setTimeout(function(){if(!h.contains(document.activeElement)){h.classList.remove('tdopen');tdDepAll();}},200);});
/* Verweise auf andere Seiten innerhalb einer Seite (data-open) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.panel [data-open]');if(!b||b.closest('.setc')||b.classList.contains('tile'))return;e.preventDefault();openPanel(b.dataset.open,true);});
/* Planung: Überblick neben der Schrittliste (breite Bildschirme) */
/* Planung als blätternde Kacheln: ein Schritt je Kachel, Start beim nächsten offenen Schritt */
stepsHtml=function(){var L=stepList(),done=L.filter(function(x){return x.d;}).length,req=L.filter(function(x){return !x.opt;}),nreq=req.find(function(x){return !x.d;}),cur=L.indexOf(nreq||L.find(function(x){return !x.d;})||L[L.length-1]);
 var card=function(x,i){var st=x.d?'done':(x.opt?'opt':(i===cur?'now':'todo')),lab=x.d?'Erledigt':(x.opt?'Optional':(i===cur?'Als Nächstes':'Offen'));
  return '<article class="stk '+st+'" data-i="'+i+'" aria-label="Schritt '+(i+1)+' von '+L.length+': '+esc(x.t)+'"><div class="stkh"><span class="stkn">'+(x.d?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':(i+1))+'</span><span class="stkl">'+lab+'</span></div>'
   +'<b class="stkt">'+esc(x.t)+'</b>'+(x.s?'<span class="stks">'+esc(x.s)+'</span>':'')+(!x.d&&x.h?'<p class="stkp">'+esc(x.h)+'</p>':'')
   +'<button type="button" class="dbtn'+(x.d?'':' pri')+'" data-dgo="'+x.p+'">'+esc(x.d?'Ansehen oder ändern':(x.btn||'Jetzt erledigen'))+' ›</button></article>';};
 return '<div class="dcard dcar" data-cur="'+cur+'"><div class="dsh"><b>Deine Planung</b><span>'+(nreq?done+' von '+L.length+' erledigt':'Planung fertig')+'</span></div><div class="dprog"><i style="width:'+(done/L.length*100).toFixed(1)+'%"></i></div>'
  +'<div class="stc" tabindex="0" role="group" aria-roledescription="Karussell" aria-label="Planungsschritte">'+L.map(card).join('')+'</div>'
  +'<div class="stnav"><button type="button" class="stb2" data-stg="-1" aria-label="Vorheriger Schritt">‹</button><div class="stdots">'+L.map(function(x,i){return '<button type="button" class="stdot2 '+(x.d?'d':(x.opt?'o':''))+'" data-stj="'+i+'" aria-label="Schritt '+(i+1)+': '+esc(x.t)+'"></button>';}).join('')+'</div><button type="button" class="stb2" data-stg="1" aria-label="Nächster Schritt">›</button></div></div>';};
function stcGo(c,i,smooth){var k=c.querySelectorAll('.stk'),n=k.length;i=Math.max(0,Math.min(n-1,i));var el=k[i];if(!el)return;c.scrollTo({left:el.offsetLeft-c.offsetLeft,behavior:smooth?'smooth':'auto'});stcMark(c,i);}
function stcIdx(c){var k=c.querySelectorAll('.stk'),mid=c.scrollLeft+c.clientWidth/2,b=0,bd=1e9;k.forEach(function(el,i){var d=Math.abs(el.offsetLeft-c.offsetLeft+el.clientWidth/2-mid);if(d<bd){bd=d;b=i;}});return b;}
function stcMark(c,i){var w=c.closest('.dcar');if(!w)return;w.querySelectorAll('.stdot2').forEach(function(d,j){d.classList.toggle('on',j===i);d.setAttribute('aria-current',j===i?'step':'false');});w.querySelectorAll('.stk').forEach(function(k,j){k.classList.toggle('vis',j===i);});}
document.addEventListener('click',function(e){var b=e.target.closest('[data-stg],[data-stj]');if(!b)return;var w=b.closest('.dcar'),c=w&&w.querySelector('.stc');if(!c)return;e.preventDefault();stcGo(c,b.dataset.stj!=null?+b.dataset.stj:stcIdx(c)+(+b.dataset.stg),true);});
document.addEventListener('keydown',function(e){var c=e.target.closest&&e.target.closest('.stc');if(!c||(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'))return;e.preventDefault();stcGo(c,stcIdx(c)+(e.key==='ArrowRight'?1:-1),true);});
var stcT;document.addEventListener('scroll',function(e){var c=e.target;if(!c.classList||!c.classList.contains('stc'))return;clearTimeout(stcT);stcT=setTimeout(function(){stcMark(c,stcIdx(c));},80);},true);
function stcInit(){document.querySelectorAll('.dcar .stc').forEach(function(c){if(!c.clientWidth)return;if(c.dataset.init==='1')return;c.dataset.init='1';stcGo(c,+c.closest('.dcar').dataset.cur||0,false);});}
new MutationObserver(function(){requestAnimationFrame(stcInit);}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
window.addEventListener('resize',function(){document.querySelectorAll('.dcar .stc').forEach(function(c){var i=+(c.closest('.dcar').querySelector('.stdot2.on')||{dataset:{stj:0}}).dataset.stj||0;stcGo(c,i,false);});});
try{DASHC={};}catch(e){}
/* „Alle Päckchen löschen“ (Ladeliste): zweimal tippen */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#bestClr');if(!b)return;e.preventDefault();var inf=$('bestClrInfo'),sp=b.querySelector('span');
 if(b.dataset.sure!=='1'){b.dataset.sure='1';if(inf)inf.hidden=false;if(sp)sp.textContent='Wirklich alle Päckchen löschen?';clearTimeout(b._t);b._t=setTimeout(function(){b.dataset.sure='';if(inf)inf.hidden=true;if(sp)sp.textContent='Alle Päckchen löschen';},6000);return;}
 clearTimeout(b._t);b.dataset.sure='';if(inf)inf.hidden=true;if(sp)sp.textContent='Alle Päckchen löschen';
 S.bestand={};S.paletten={};try{selP=0;}catch(x){}touch('bestand');try{drawBest();}catch(x){}try{drawLadeplan();}catch(x){}try{calcPk();}catch(x){}try{dashRefresh&&dashRefresh();}catch(x){}toast('Alle geladenen Päckchen und die Belegung im Ladeplan sind gelöscht. Abgaben bleiben erhalten.');});

/* ===== Abgabe direkt am Stellplatz (mit Spracheingabe) ===== */
var PAB={pk:{},txt:'',ort:null,rec:null,on:false,ask:null};
function pabReset(){PAB.centre="";PAB.pk={};PAB.txt='';PAB.ask=null;pabStop();}
function pabOrt(){return PAB.ort||'';}
function pabKeys(st){var o=[];SX.forEach(function(v){AG.forEach(function(a){var k=v[0]+a[0];if(num(st.ld[k])>0)o.push(k);});});return o;}
function pabRowsHtml(st){var ks=pabKeys(st);
 return ks.map(function(k){var av=num(st.ld[k])-num(st.u[k]),n=num(PAB.pk[k]),bad=n>Math.max(0,av);
  return '<div class="pabr'+(n?' on':'')+(bad?' bad':'')+'"><span class="sxd" style="background:'+SXC[k[0]]+'"></span><span class="pabl"><b>'+esc(vLabel(k))+'</b><small>'+(bad?'nur '+Math.max(0,av)+' da':'noch '+av+(n?' → danach '+(av-n):''))+'</small></span>'
   +'<span class="pabs"><button type="button" class="pabb" data-pstep="'+k+'" data-d="-1" aria-label="Eins weniger">−</button><input type="number" min="0" inputmode="numeric" data-pab="'+k+'" value="'+(n||'')+'" placeholder="0" aria-label="Abgabe '+esc(vLabel(k))+'"><button type="button" class="pabb" data-pstep="'+k+'" data-d="1" aria-label="Eins mehr">+</button></span><div class="quickSet">'+[5,10,20,50,'all'].map(function(q){return '<button type="button" data-pick="'+k+'" data-qty="'+q+'" '+(q!=='all'&&q>av?'disabled':'')+'>'+(q==='all'?'Alle':q)+'</button>';}).join('')+'</div></div>';}).join('');}
function pabSumTxt(){var t=sumObj(PAB.pk);return t?'Abgabe speichern ('+t+' Päckchen)':'Abgabe speichern';}
function drawPalEditor(){
 var ed=$('paled');if(!ed)return;
 if(!selP){ed.innerHTML='';pabStop();return;}
 var st=palStats(selL,selP),x=lkwList().find(function(v){return lkwKey(v)===selL;}),edit=palEditable();
 var nr0=S.paletten[selL]&&S.paletten[selL][selP]&&S.paletten[selL][selP].nr;
 var h='<div class="palx"><div class="pabh"><b>Stellplatz '+selP+(nr0?' · Palette '+esc(nr0):'')+(x?' · '+esc(lkwName(x)):'')+'</b><button type="button" class="mini" data-act="palclose" aria-label="Stellplatz schließen">Schließen</button></div>';
 if(st.tot){
  var sr=!!vSR();
  h+='<div class="pab"><div class="pabtop"><div class="pabin"><label for="pabtxt">Abgabe sprechen oder tippen</label><input id="pabtxt" value="'+esc(PAB.txt)+'" placeholder="z. B. fünf Grundschule Jungen und drei Kita Mädchen" autocomplete="off"><p class="small pabst" id="pabst" aria-live="polite">'+(PAB.on?'Ich höre zu …':(sr?'Unten aufs Mikrofon tippen und sprechen.':'Tippe ins Feld und nutze das Mikrofon deiner Tastatur.'))+'</p></div></div>'
   +distPlaceSelect()+'<div class="pabmeta"><label for="pabort">Ort der Abgabe</label><input id="pabort" list="ortliste" autocomplete="off" placeholder="z. B. Schule, Kindergarten, Ort" value="'+esc(pabOrt())+'"></div>'
   +'<div class="pabrows" id="pabrows">'+pabRowsHtml(st)+'</div>'
   +'<div class="pabbar"><div id="dropBalance" role="status"></div><button type="button" class="pabmic'+(PAB.on?' on':'')+'" data-pmic aria-label="'+(sr?'Abgabe sprechen':'Diktieren')+'">'+i2('mic')+'</button><button type="button" class="primary pabsave" data-pabok aria-describedby="dropBalance"'+(sumObj(PAB.pk)?'':' disabled')+'>'+pabSumTxt()+'</button></div></div>';
 }else h+='<p class="small pabempty">'+(edit?'Auf diesem Stellplatz ist noch nichts geladen. Trag unten ein, was hier steht.':'Auf diesem Stellplatz ist nichts geladen.')+'</p>';
 var ab=S.abgaben.filter(function(a){return a.lkw===selL&&num(a.platz)===selP;});
 if(ab.length)h+='<div class="pabhist"><b>Bisher abgegeben</b>'+ab.map(function(a){return '<div class="pabhr"><span>'+esc([dde(a.datum),a.ort].filter(Boolean).join(' · ')||'Abgabe')+'</span><b>'+sumObj(a.pk)+'</b><button type="button" class="bx" data-pabdel="'+a.id+'" aria-label="Abgabe löschen">'+(PAB.ask===a.id?'Löschen?':'×')+'</button></div>';}).join('')+'</div>';
 if(edit){h+='<details class="pabload"'+(st.tot?'':' open')+'><summary>Ladung dieses Stellplatzes '+(st.tot?'bearbeiten':'eintragen')+'</summary><div class="scroll"><table class="pt"><tr><th></th>'+SX.map(function(v){return '<th><i style="display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px;background:'+SXC[v[0]]+'"></i>'+v[1]+'</th>';}).join('')+'</tr>';
  AG.forEach(function(a){h+='<tr><th>'+a[1]+'</th>'+SX.map(function(v){var k=v[0]+a[0],l=num(st.ld[k]),u=num(st.u[k]),r=l-u;
   return '<td><input type="number" min="0" id="pal-'+k+'" data-pal="'+k+'" aria-label="Geladen '+v[1]+' '+a[1]+'" value="'+(l||'')+'"><small class="'+(r<0?'neg':'')+'">'+(u?r+' verfügbar, '+u+' abgegeben':(l?l+' verfügbar':''))+'</small></td>';}).join('')+'</tr>';});
  h+='</table></div></details>';}
 ed.innerHTML=h+'</div>';
}
function pabInputValid(t){return t.validity.valid&&(t.value===''||Number.isSafeInteger(t.valueAsNumber)&&t.valueAsNumber>=0);}
function pabRowState(t,st){
 var k=t.dataset.pab,av=Math.max(0,num(st.ld[k])-num(st.u[k])),n=num(PAB.pk[k]),invalid=!pabInputValid(t),row=t.closest('.pabr');
 t.setAttribute('aria-invalid',String(invalid||n>av));
 row.classList.toggle('on',!!n);row.classList.toggle('bad',invalid||n>av);
 row.querySelector('small').textContent=invalid?'Ganze Zahl ab 0 eingeben':n>av?'nur '+av+' da':'noch '+av+(n?' → danach '+(av-n):'');
}
function pabRefresh(key){
 var st=palStats(selL,selP),r=$('pabrows');if(!r)return;
 // Andere Felder samt noch unvollständiger Zahl und Cursor erhalten.
 r.querySelectorAll('[data-pab]').forEach(function(t){
  var k=t.dataset.pab;if(key&&key!==k)return;
  if(!key&&!pabInputValid(t))delete PAB.pk[k];else t.value=PAB.pk[k]||'';
  pabRowState(t,st);
 });
}
function pabParse(){var r=vParse(PAB.txt),st=palStats(selL,selP),ks=pabKeys(st),miss=[];PAB.pk={};
 Object.keys(r.items).forEach(function(k){if(ks.indexOf(k)<0)miss.push(vLabel(k));else PAB.pk[k]=r.items[k];});
 pabRefresh();var s=$('pabst');if(s&&!PAB.on){var m=[];if(miss.length)m.push('Nicht auf diesem Platz: '+miss.join(', ')+'.');if(r.unclear.length)m.push('Nicht verstanden: „'+r.unclear.join('“, „')+'“.');if(!m.length&&PAB.txt.trim())m.push(sumObj(PAB.pk)?'Bitte prüfen und speichern.':'Keine Päckchen erkannt. Nenne Anzahl, Altersgruppe und Jungen, Mädchen oder Unisex.');s.textContent=m.join(' ');}}
function pabStart(){var SR=vSR(),t=$('pabtxt');if(!SR){if(t)t.focus();return;}pabStop();
 var r=new SR();r.lang='de-DE';r.interimResults=true;r.continuous=false;PAB.rec=r;PAB.on=true;var m=document.querySelector('[data-pmic]');if(m)m.classList.add('on');var s=$('pabst');if(s)s.textContent='Ich höre zu …';
 r.onresult=function(ev){var x='';for(var i=0;i<ev.results.length;i++)x+=ev.results[i][0].transcript;PAB.txt=x;var t2=$('pabtxt');if(t2)t2.value=x;pabParse();};
 r.onerror=function(ev){var m2={'not-allowed':'Mikrofon nicht erlaubt. Bitte freigeben oder ins Feld tippen.','no-speech':'Nichts gehört. Tippe erneut auf das Mikrofon.','network':'Spracherkennung braucht Internet. Du kannst auch ins Feld tippen.','audio-capture':'Kein Mikrofon gefunden.'}[ev.error];var s2=$('pabst');if(m2&&s2)s2.textContent=m2;};
 r.onend=function(){PAB.on=false;var m3=document.querySelector('[data-pmic]');if(m3)m3.classList.remove('on');var s3=$('pabst');if(s3&&/höre/.test(s3.textContent)){s3.textContent='';pabParse();if(!s3.textContent)s3.textContent='Unten aufs Mikrofon tippen und sprechen.';}};
 try{r.start();}catch(e){PAB.on=false;}}
function pabStop(){PAB.on=false;try{if(PAB.rec)PAB.rec.stop();}catch(e){}PAB.rec=null;}
function pabSave(){var tot=sumObj(PAB.pk);if(!tot||!selP)return;var ort=(($('pabort')||{}).value||'').trim(),d=entryDate(),lk=selL,p=selP;PAB.ort=ort;
 var a=S.abgaben.find(function(x){return !x.proof&&(x.centre||'')===(PAB.centre||'')&&(x.tour||'')===(S.tour||'')&&x.lkw===lk&&num(x.platz)===p&&x.datum===d&&String(x.ort||'').trim().toLowerCase()===ort.toLowerCase();});
 if(!a){a={id:rid(),centre:PAB.centre||'',tour:S.tour||'',ort:ort,datum:d,pk:{},von:C.user?meTag():'',lkw:lk,platz:p};S.abgaben.push(a);}
 Object.keys(PAB.pk).forEach(function(k){a.pk[k]=num(a.pk[k])+num(PAB.pk[k]);});
 a.updated=Date.now();touch('abgabe:'+a.id);pabReset();drawAbg();calcPk();drawPalView();drawPalEditor();
 var st=palStats(lk,p),msg=tot+' Päckchen von Stellplatz '+p+' abgegeben. Dort noch '+Math.max(0,st.rem)+'.';toast(msg);
 try{if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(msg);u.lang='de-DE';speechSynthesis.cancel();speechSynthesis.speak(u);}}catch(e){}
 var s=$('pabst');if(s)s.textContent='Gespeichert. Für die nächste Abgabe wieder aufs Mikrofon tippen.';}
$('ladeplan').addEventListener('click',function(e){var t=e.target;
 if(t.closest('[data-pmic]')){if(PAB.on)pabStop();else pabStart();return;}
 var sb=t.closest('[data-pstep]');if(sb){var k=sb.dataset.pstep,input=sb.closest('.pabr').querySelector('[data-pab]');
  if(!pabInputValid(input)){input.focus();return;}
  PAB.pk[k]=Math.max(0,num(PAB.pk[k])+(+sb.dataset.d));if(!PAB.pk[k])delete PAB.pk[k];pabRefresh(k);return;}
 if(t.closest('[data-pabok]')){pabSave();return;}
 var db=t.closest('[data-pabdel]');if(db){var id=db.dataset.pabdel;if(PAB.ask!==id){PAB.ask=id;drawPalEditor();return;}
  S.abgaben=S.abgaben.filter(function(a){return a.id!==id;});PAB.ask=null;touch('abgabe:'+id);drawAbg();calcPk();drawPalView();drawPalEditor();toast('Abgabe gelöscht.');}
});
$('ladeplan').addEventListener('input',function(e){var t=e.target;
 if(t.id==='pabtxt'){PAB.txt=t.value;pabParse();return;}
 if(t.id==='pabort'){PAB.ort=t.value;return;}
 var k=t.dataset.pab;if(k){if(pabInputValid(t)&&t.valueAsNumber>0)PAB.pk[k]=t.valueAsNumber;else delete PAB.pk[k];
  pabRowState(t,palStats(selL,selP));}
});
/* Platzwechsel setzt die Eingabe zurück */
(function(){var pp=null;var o=drawPalView;drawPalView=function(){if(selP!==pp){pp=selP;pabReset();}return o.apply(this,arguments);};})();

/* Übersicht: nach der Ladeliste nur Ladeplan und Bestand */
function pkMode(){var hasL=lkwList().length>0,loaded=!!(sumObj(S.bestand)||sumObj(palAll()));
 document.body.classList.toggle('pklkw',hasL);document.body.classList.toggle('pkload',loaded);
 var r=$('pkabglnk');if(!r){var rest=$('rest');if(rest){r=document.createElement('div');r.id='pkabglnk';rest.parentNode.appendChild(r);}}
 if(r)r.innerHTML=S.abgaben.length?'<button type="button" class="linkbtn" data-open="abgaben">Alle Einträge ansehen (Ort, Datum, Fotos)</button>':'';
 var l=$('pkllnk');if(!l){var lp=$('ladeplan');if(lp){l=document.createElement('div');l.id='pkllnk';lp.parentNode.appendChild(l);}}
 if(l)l.innerHTML=loaded&&!document.body.classList.contains('helfer')?'<button type="button" class="linkbtn" data-open="ladeliste">Ladeliste ansehen oder neu einlesen</button>':'';}
(function(){var o=calcPk;calcPk=function(){var r=o.apply(this,arguments);try{pkMode();}catch(e){}return r;};})();
(function(){var o=fabUpdate;fabUpdate=function(){o.apply(this,arguments);var f=$('fab');if(f&&APP.pid==='abgaben'&&lkwList().length)f.hidden=true;};})();
setTimeout(function(){try{delete FABC.ladeplan;FABC.abgaben=[['Abgabe von Hand','#addabg']];}catch(e){}},0);
function dashPk(){var d=brStatData(),ld=d.ld,ab=d.ab,bord=Math.max(0,ld-ab),hf=document.body.classList.contains('helfer'),hasL=lkwList().length>0;
 var go=hasL?'<button type="button" class="dbtn pri big" data-dgo="ladeplan">'+ico('plan')+'Ladeplan öffnen</button>':'<button type="button" class="dbtn pri big" data-dgo="abgaben" data-dadd="addabg">'+ico('gift')+'Abgabe erfassen</button>';
 if(!ld&&!ab)return '<div class="dcard dempty"><span class="dei">'+ico('gift')+'</span><b>Noch keine Päckchen geladen</b><p class="small mute">'+(hf?'Sobald die Tourleitung die Ladeliste einliest, siehst du hier, was an Bord ist.':'Lies die Ladeliste ein (Foto, PDF oder Excel). Danach erfasst du die Abgaben direkt am Stellplatz im Ladeplan.')+'</p>'
  +(hf?'':'<div class="dact"><button type="button" class="dbtn pri" data-dgo="ladeliste">'+ico('list')+'Ladeliste einlesen</button></div>')+'</div>';
 return '<div class="dcard dpk">'+uxRing(ld?ab/ld:0,112,uxN(ab),ld?'von '+uxN(ld)+' verteilt':'verteilt')+'<div class="dstats"><div><b>'+uxN(ld)+'</b><span>geladen</span></div><div><b>'+uxN(ab)+'</b><span>verteilt</span></div><div class="'+(bord?'hot':'')+'"><b>'+uxN(bord)+'</b><span>noch an Bord</span></div></div></div>'
  +'<div class="dcard dages">'+(function(){var mx=Math.max.apply(null,d.age.map(function(g){return g.t;}))||1;return d.age.map(function(g){var p=g.ld?g.t/g.ld:g.t/mx;return '<div class="dage"><span class="dal">'+esc(g.l)+'<small>'+esc(g.r)+'</small></span><span class="dbar"><i style="width:'+(p*100).toFixed(1)+'%"></i></span><span class="dan">'+uxN(g.t)+(g.ld?' / '+uxN(g.ld):'')+'</span></div>';}).join('');})()+'</div>'
  +'<div class="dact solo">'+go+'</div>';}
DASH.paeckchen=dashPk;try{DASHC={};}catch(e){}
try{pkMode();}catch(e){}

/* ===== Beim Neuladen auf der aktuellen Seite bleiben ===== */
var NAVK='roadbook-ort',NAVR=true;setTimeout(function(){NAVR=false;},0);
function navSave(v,pid){if(NAVR)return;try{localStorage.setItem(NAVK,JSON.stringify({v:v,pid:pid||'',y:0,t:Date.now()}));}catch(e){}}
function navY(){try{var o=JSON.parse(localStorage.getItem(NAVK)||'null');if(o){o.y=SCR.scrollTop;o.t=Date.now();localStorage.setItem(NAVK,JSON.stringify(o));}}catch(e){}}
function areaSet(a){try{document.body.dataset.area=a;}catch(e){}}
(function(){var st=setTab;setTab=function(n){var r=st.apply(this,arguments);try{areaSet(APP.tab);navSave(APP.tab,'');}catch(e){}return r;};
 var op=openPanel;openPanel=function(pid){var r=op.apply(this,arguments);try{if(APP.pid===pid)navSave(APP.tab,pid);}catch(e){}return r;};
 var cp=closePanel;closePanel=function(){var r=cp.apply(this,arguments);try{if(!APP.pid)navSave(APP.tab,'');}catch(e){}return r;};
 var ss=showStart;showStart=function(){var r=ss.apply(this,arguments);areaSet('start');navSave('start','');return r;};})();
(function(){var tm=null;try{SCR.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(navY,400);},{passive:true});}catch(e){}})();
function rbRestore(){var o=null;try{o=JSON.parse(localStorage.getItem(NAVK)||'null');}catch(e){}
 if(!o||!o.v||o.v==='start'||Date.now()-o.t>4*3600*1000)return false;if(TABS.indexOf(o.v)<0)return false;
 try{setTab(o.v);if(o.pid&&itemOf(o.pid)){openPanel(o.pid,false);try{history.replaceState({tab:o.v,pid:o.pid},'');}catch(e){}}}catch(e){return false;}
 NAVR=false;navSave(APP.tab,APP.pid);NAVR=true;var y=o.y||0;if(y)setTimeout(function(){SCR.scrollTo(0,y);navY();},350);return true;}
/* ===== Neue App-Version automatisch laden ===== */
var UPD={tag:null,pending:false};
function updTag(){return fetch('index.html',{method:'HEAD',cache:'no-store'}).then(function(r){return r.ok?(r.headers.get('etag')||r.headers.get('last-modified')):null;}).catch(function(){return null;});}
function updSafe(){if(document.hidden)return true;var a=document.activeElement;if(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))return false;
 if(document.querySelector('.sheetbg,[role="dialog"]:not([hidden])'))return false;try{if(PAB.on||VS.on)return false;}catch(e){}
 try{if(C.konvoi&&Object.keys(C.dirty||{}).length)return false;}catch(e){}return true;}
function updGo(){if(!UPD.pending)return;if(!updSafe()){setTimeout(updGo,3000);return;}try{saveLocal();}catch(e){}try{navY();}catch(e){}try{sessionStorage.setItem('roadbook-upd','1');}catch(e){}location.reload();}
function updCheck(){if(UPD.pending)return;updTag().then(function(t){if(!t)return;if(!UPD.tag){UPD.tag=t;return;}if(t!==UPD.tag){UPD.pending=true;updGo();}});}
if(/^https:/.test(location.protocol)){updCheck();setInterval(updCheck,3*60*1000);document.addEventListener('visibilitychange',function(){if(!document.hidden)updCheck();});window.addEventListener('focus',updCheck);
 try{if(sessionStorage.getItem('roadbook-upd')){sessionStorage.removeItem('roadbook-upd');setTimeout(function(){toast('Die App wurde auf die neueste Version aktualisiert.');},1200);}}catch(e){}}

/* ===== WhatsApp-Gruppe: Einladungslink an alle Mitfahrer einer Tour ===== */
var WA={key:'',i:0};
function waStore(k){var M=S.mf;if(!M.wa)M.wa={};return M.wa[k]||(M.wa[k]={link:'',sent:{}});}
function waPeople(k){var p=k.split('|'),s=mfStat(p[0],p[1]);return s.p.slice().sort(function(a,b){return a.n.localeCompare(b.n,'de');});}
function waNum(p){return telIntl(p.tel,CC[p.cc]||'49').replace(/[^0-9]/g,'');}
function waText(k,p){var t=k.split('|'),v=String(p.n||'').trim().split(/\s+/)[0]||'';return 'Hallo '+v+', hier ist die WhatsApp-Gruppe für unsere Tour '+t[1]+' ('+t[0]+') beim Weihnachtspäckchenkonvoi. Tritt bitte über diesen Link bei: '+waStore(k).link;}
function waOk(l){return /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]{10,}/.test(String(l||'').trim());}
function waHtml(k){var st=waStore(k),P=waPeople(k),withT=P.filter(function(p){return waNum(p).length>=8;}),sent=withT.filter(function(p){return st.sent[p.id];}).length,ok=waOk(st.link);
 var h='<div class="wainv" data-wak="'+esc(k)+'"><div class="waih"><span class="stdot wadot">'+i2('users')+'</span><span class="stt"><b class="stn">WhatsApp-Gruppe</b><span class="stm">'+(withT.length?sent+' von '+withT.length+' eingeladen':'Niemand mit Telefonnummer')+(P.length>withT.length?' · '+(P.length-withT.length)+' ohne Nummer':'')+'</span></span></div>'
  +'<label for="wal-'+esc(k)+'">Einladungslink der Gruppe</label><input id="wal-'+esc(k)+'" data-walink inputmode="url" autocomplete="off" placeholder="https://chat.whatsapp.com/…" value="'+esc(st.link)+'">'
  +'<p class="small">Gruppe in WhatsApp erstellen → Gruppeninfo → „Per Link einladen“ → Link kopieren und hier einfügen.</p>';
 if(WA.key===k&&ok){var L=withT,i=WA.i;while(i<L.length&&st.sent[L[i].id]&&WA.skipSent)i++;
  if(i>=L.length){h+='<div class="waflow done"><b>Fertig.</b> Alle '+L.length+' Personen mit Nummer sind durchgegangen.<button type="button" class="mini" data-waend>Schließen</button></div>';}
  else{var p=L[i];h+='<div class="waflow"><span class="small">Person '+(i+1)+' von '+L.length+(st.sent[p.id]?' · schon eingeladen':'')+'</span><b class="wan">'+esc(p.n)+'</b><span class="small">+'+esc(waNum(p))+'</span>'
   +'<div class="wabtns"><button type="button" class="primary wago" data-wasend="'+esc(p.id)+'">'+'In WhatsApp öffnen</button><button type="button" data-waskip>Überspringen</button><button type="button" class="mini" data-waend>Abbrechen</button></div>'
   +'<p class="small">WhatsApp öffnet den Chat mit fertiger Nachricht. Dort auf Senden tippen und zurück in die App wechseln.</p></div>';}}
 else h+='<div class="row"><button type="button" class="'+(ok?'primary':'')+'" data-wastart'+(ok&&withT.length?'':' disabled')+'>'+(sent?'Weiter einladen':'Alle einladen')+' ('+withT.length+')</button>'+(sent?'<button type="button" class="mini" data-wareset>Liste zurücksetzen</button>':'')+'</div>'+(st.link&&!ok?'<p class="wn">Das sieht nicht wie ein WhatsApp-Gruppenlink aus (https://chat.whatsapp.com/…).</p>':'');
 return h+'</div>';}
function waInject(){var host=$('mflbody');if(!host||!S.mf)return;host.querySelectorAll('details.mft[data-otour]').forEach(function(d){var k=d.dataset.otour,b=d.querySelector('.mftb');if(!b||!waPeople(k).length)return;var old=b.querySelector('.wainv');var w=document.createElement('div');w.innerHTML=waHtml(k);var n=w.firstChild;if(old)old.replaceWith(n);else{var ap=b.querySelector('[data-mapply]');b.insertBefore(n,ap||null);}});}
function waRedraw(k){var el=document.querySelector('#mflbody .wainv[data-wak="'+(window.CSS&&CSS.escape?CSS.escape(k):k)+'"]');if(!el)return;var w=document.createElement('div');w.innerHTML=waHtml(k);el.replaceWith(w.firstChild);}
(function(){var o=drawMfl;drawMfl=function(){var r=o.apply(this,arguments);try{waInject();}catch(e){}return r;};})();
$('mflbody').addEventListener('input',function(e){var t=e.target;if(t.dataset.walink==null)return;e.stopPropagation();var k=t.closest('[data-wak]').dataset.wak;waStore(k).link=t.value.trim();touch('mitfahrer');
 var bt=t.closest('.wainv').querySelector('[data-wastart]');if(bt){var ok=waOk(t.value);bt.disabled=!(ok&&waPeople(k).some(function(p){return waNum(p).length>=8;}));bt.classList.toggle('primary',ok);}},true);
$('mflbody').addEventListener('click',function(e){var b=e.target.closest('[data-wastart],[data-wasend],[data-waskip],[data-waend],[data-wareset]');if(!b)return;e.stopPropagation();var k=b.closest('[data-wak]').dataset.wak,st=waStore(k);
 var L=waPeople(k).filter(function(p){return waNum(p).length>=8;});
 if(b.dataset.wastart!=null){WA.key=k;WA.skipSent=true;WA.i=0;}
 else if(b.dataset.wasend){var p=L.find(function(x){return x.id===b.dataset.wasend;});if(p){var url='https://wa.me/'+waNum(p)+'?text='+encodeURIComponent(waText(k,p));st.sent[p.id]=1;touch('mitfahrer');WA.i=L.indexOf(p)+1;WA.skipSent=false;window.open(url,'_blank');}}
 else if(b.dataset.waskip!=null){WA.i++;WA.skipSent=false;}
 else if(b.dataset.wareset!=null){st.sent={};touch('mitfahrer');}
 else if(b.dataset.waend!=null){WA.key='';}
 waRedraw(k);},true);

try{fotoFill($('abglist'));}catch(e){}
/*XJSE*/
var APPC={cockpit:{name:'Cockpit',items:[]},
 planung:{name:'Planung',icon:'map',items:[
  {id:'vorschau',hero:1,q:'#out',t:'Roadbook ansehen',i:'book',st:function(){return sumTxt('sum',2)||regionSub()||'Zeitplan und Etappen';}},
  {id:'pdf',hide:1,h:'Export',t:'Export',i:'pdf',st:function(){return 'PDF und Web-Version, mit Deckblatt und Karten';}},
  {id:'konvoi',g:'Tour',h:'Konvoi',t:'Konvoi',i:'flag',st:function(){return S.region&&S.tour?"Deckblatt":"Tour wählen";}},
  {id:'strecke',g:'Tour',h:'Strecke und Stopps',t:'Strecke',i:'route',st:function(){var km=withTrip(null,sched).total;return km?kmf(km):"Stopps planen";}},
  {id:'unterkunft',g:'Tour',h:'Übernachtungen und Zimmer',t:'Unterkünfte',i:'bed',st:function(){return plural(uList().length,"Unterkunft","Unterkünfte");}},
  {id:'infos',g:'Tour',h:'Infoseiten',t:'Infoseiten',i:'doc',st:function(){return plural((S.infos||[]).length,"Seite","Seiten");}},
  {id:'mfl',g:'Team und Fahrzeuge',h:'Mitfahrerliste',t:'Mitfahrer',i:'users',st:function(){return S.mf?plural(S.mf.p.length,"Person","Personen"):"CSV-Import";}},
  {id:'fahrzeuge',g:'Team und Fahrzeuge',h:'Fahrzeuge und Besatzung',t:'Fahrzeuge',i:'truck',st:function(){var n=cnt('#fzedit .fzt'),m=[].filter.call(document.querySelectorAll('#fzedit input.kz'),function(x){return !x.value.trim();}).length;return n?(m?{w:1,t:m+' ohne Kennz.'}:plural(n,'Fahrzeug','Fahrzeuge')):'Noch keine';}},
  {id:'kontakte',g:'Team und Fahrzeuge',h:'Teamleitung und Ansprechpartner',t:'Kontakte',i:'phone',st:function(){return plural(cnt("#kedit [data-k]"),"Eintrag","Einträge");}},
  {id:'fahrplan',g:'Team und Fahrzeuge',h:'Fahrerplan',t:'Fahrerplan',i:'swap',st:function(){var PL=fpPlanCached();if(!PL.veh.length)return 'Wer fährt wann';if(!PL.stages.length)return 'Strecke fehlt';var m=0,o=0;PL.veh.forEach(function(v){v.pool.names.forEach(function(n){if(!v.cnt[n])m++;});PL.stages.forEach(function(s){if(!v.plan[s.key])o++;});});return o?{w:1,t:plural(o,'Etappe','Etappen')+' ohne Fahrer'}:m?{w:1,t:plural(m,'Person fährt','Personen fahren')+' noch nicht'}:plural(PL.stages.length,'Etappe','Etappen');}},
  {id:'fahrer',g:'Unterwegs',h:'Fahrermodus',t:'Fahrermodus',i:'steer',st:function(){try{var st=fmAll().filter(function(r){return isStop(r.s);});if(st.length<2||!st.some(function(r){return r.s.o.name;}))return 'Nächster Halt in großer Schrift';return 'Als Nächstes: '+(st[fmAuto(st)].s.o.name||'Ort offen');}catch(e){return '';}}},
  {id:'check',g:'Unterwegs',h:'Checklisten',t:'Checklisten',i:'check',st:function(){var L=fzRows(),n=0,t=0;L.forEach(function(x){var p=chkProg(vehKey(x));n+=p.n;t+=p.t;});return n?n+' von '+t+' Punkten erledigt':'Packen, Grenze, Fahrzeug';}},
  {id:'laender',g:'Unterwegs',h:'Länderinfos',t:'Länderinfos',i:'globe',st:function(){return 'Notruf, Maut, Grenze';}},
  {id:'sprache',g:'Unterwegs',h:'Sprachhilfe',t:'Sprachhilfe',i:'lang',st:function(){var L=SPREG[regionOf()];return L?L.map(function(k){return SPL[k].n;}).join(', '):'Sätze zum Zeigen und Vorlesen';}},
  {id:'einst',hide:1,h:'Einstellungen und Datensicherung',t:'Einstellungen',i:'save',st:function(){return 'Karten, Daten sichern';}},
  {id:'datenschutz',hide:1,h:'Datenschutz',t:'Datenschutz',i:'doc',st:function(){return '';}},
  {id:'about',hide:1,h:'Über die App',t:'Über die App',i:'doc',st:function(){return '';}}]},
 paeckchen:{name:'Päckchen',icon:'gift',items:[
  {id:'abgaben',h:'Abgaben',t:'Abgabehistorie',i:'drop',st:function(){var n=cnt('#abglist .abg');return n?plural(n,'Abgabe','Abgaben'):'Noch keine erfasst';}},
  {id:'anbord',h:'Noch an Bord',t:'Bestand an Bord',i:'box',st:function(){return sumTxt('psum',1)||'–';}},
  {id:'ladeplan',h:'Ladeplan Auflieger',t:'Ladeplan Lkw',i:'plan',st:function(){var n=lkwList().length;return n?plural(n,'Lkw','Lkw'):'Erst Lkw in der Planung';}},
  {id:'ladeliste',h:'Ladeliste',t:'Ladeliste einlesen',i:'list',st:function(){return 'Ladelisten einlesen / hochladen';}}]},
 abrechnung:{name:'Abrechnung',icon:'receipt',items:[
  {id:'beitraege',h:'Mitfahrerbeiträge',t:'Mitfahrerbeiträge',i:'coins',st:function(){var b=beitrSum(bList());return b.n?b.paid+' von '+b.n+' bezahlt · offen '+eurTxt(b.open):'Noch niemand eingetragen';}},
  {id:'auslagen',q:'#sec-abr',t:'Ausgaben',i:'receipt',st:function(){var n=cnt('#abr .abpos'),b=cnt('#abr .bcard');return n?plural(n,'Position','Positionen')+(b?' · '+plural(b,'Beleg','Belege'):''):'Noch keine Position';}},
  {id:'tank',q:'#sec-tank',t:'Tankprotokoll',i:'fuel',st:function(){return sumTxt('tksum',1)||'Je Fahrzeug';}},
  {id:'kosten',h:'Kostenübersicht',t:'Kostenübersicht',i:'calc',st:function(){var d=kuData();return d.n?kuEur(d.tot)+(d.km?' · '+kuEur(d.tot/d.km)+' je km':''):'Für die Geschäftsführung';}},
  {id:'bericht',h:'Abschlussbericht',t:'Abschlussbericht',i:'report',st:function(){var n=brDone();return n?n+' von 7 Abschnitten ausgefüllt':'Nach der Tour ausfüllen';}}]}};
var APP={tab:'planung',pid:'',scroll:{}};
function appInit(){
 var plan=APPC.planung;
 APPC.cockpit.items=plan.items.filter(it=>it.g==='Unterwegs');
 plan.items=plan.items.filter(it=>it.g!=='Unterwegs');
 APPC.cockpit.items.forEach(function(it){
  var panel=Array.from($('v-planung').querySelectorAll('.panel')).find(p=>p.querySelector('h2')?.textContent.trim().startsWith(it.h));
  if(panel)$('v-cockpit').appendChild(panel);
 });

 TABS.forEach(function(tab){var cfg=APPC[tab];if(!cfg.items.length)return;var sec=$('v-'+tab),panels=[].slice.call(sec.querySelectorAll('.panel'));
  cfg.items.forEach(function(it){var p=it.q?document.querySelector(it.q):panels.find(function(x){var h=x.querySelector('h2');return h&&h.textContent.trim().indexOf(it.h)===0;});if(!p)return;p.dataset.pid=it.id;it.el=p;});
  if(tab==='cockpit')return;var g=document.createElement('div');g.className='tiles';
  var lg='';g.innerHTML=cfg.items.filter(function(it){return it.el&&!it.hide;}).map(function(it){var gh='';if(it.g&&it.g!==lg){gh='<h3 class="tgh">'+esc(it.g)+'</h3>';lg=it.g;}
   if(it.hero)return '<div class="tile hero" role="listitem">'+ico(it.i)+'<span class="hst"><b>Roadbook</b><span data-st="'+it.id+'"></span></span><span class="hbtns"><button type="button" class="hp" data-open="'+it.id+'">'+ico('book')+'Ansehen</button><button type="button" data-open="pdf">'+ico('pdf')+'PDF<span class="lg"> exportieren</span></button><button type="button" data-open="fahrer">'+ico('steer')+'Fahren</button></span></div>';
   return gh+'<button type="button" class="tile" data-open="'+it.id+'">'+ico(it.i)+'<b>'+esc(it.t)+'</b><span data-st="'+it.id+'"></span></button>';}).join('');
  if(tab==='planung'){
   g.classList.add('planGroups');g.removeAttribute('role');
   var group,grid;
   Array.from(g.children).forEach(function(node){
    if(node.classList.contains('hero')){node.remove();return;}
    if(node.matches('h3')){
     var key=node.textContent==='Tour'?'tour':'team';
     group=document.createElement('details');group.className='planGroup';
     group.open=P.planGroups?.[key]!==false;
     var summary=document.createElement('summary');summary.textContent=node.textContent;
     grid=document.createElement('div');grid.className='planGrid';
     group.append(summary,grid);node.replaceWith(group);
     group.addEventListener('toggle',function(){(P.planGroups||(P.planGroups={}))[key]=this.open;savePrefs();});
    }else if(grid)grid.append(node);
   });
  }
  sec.insertBefore(g,sec.firstChild);
  g.addEventListener('click',function(e){var b=e.target.closest('[data-open]');if(b)openPanel(b.dataset.open,true);});});
 document.querySelectorAll('.panel[data-pid]').forEach(function(p){var h=p.querySelector(':scope>h2');var el=h?h.nextElementSibling:p.firstElementChild;
  if(el&&el.matches('p.small,p.info')&&el.textContent.trim().length>110){var d=document.createElement('details');d.className='hint';d.innerHTML='<summary>Hinweise zu diesem Bereich</summary>';el.parentNode.insertBefore(d,el);d.appendChild(el);el.style.marginTop='0';}});
 tilesRefresh();setInterval(function(){if(!APP.pid&&document.visibilityState==='visible')tilesRefresh();},1500);
 window.addEventListener('popstate',function(e){var st=e.state||{},sb=(!st.pid&&typeof pulseBack!=='undefined'&&pulseBack&&APP.pid===pulseBack.pid)?pulseBack:null;if(sb){pulseBack=null;setTimeout(function(){pulseFind(sb.run,sb.q);},0);}if(st.start){showStart();return;}if(st.tab&&(st.tab!==APP.tab||!$('v-start').hidden))setTab(st.tab);if(st.pid)openPanel(st.pid,false);else closePanel(false);
  if(Number.isFinite(st.scroll)&&st.tab===APP.tab&&st.pid===APP.pid)SCR.scrollTo(0,st.scroll);});
 try{history.replaceState({tab:APP.tab,pid:''},'');}catch(x){}
}
function itemOf(pid){var r=null;TABS.forEach(function(t){APPC[t].items.forEach(function(it){if(it.id===pid)r={tab:t,it:it};});});return r;}
function tilesRefresh(){TABS.forEach(function(t){APPC[t].items.forEach(function(it){var el=document.querySelector('span[data-st="'+it.id+'"]');if(!el)return;var v='';try{v=it.st();}catch(x){}var w=v&&v.w;el.textContent=w?v.t:v;el.className=w?'warn':'';});});}
function showStart(){try{drawInst();}catch(e){}if(APP.pid)closePanel(false);TABS.forEach(function(k){$('v-'+k).hidden=true;$('tab-'+k).setAttribute('aria-selected','false');});$('v-start').hidden=false;document.body.classList.add('onstart');
 $('apptitle').textContent='Start';$('btnBack').hidden=true;document.title='Roadbook Weihnachtspäckchenkonvoi';var c=$('stcur');if(c){var r=regionSub(),d=S.date?'Abfahrt '+dde(S.date)+(S.time?', '+S.time+' Uhr':''):'';c.textContent=[r,d].filter(Boolean).join(' · ');}
 try{if(typeof fabUpdate==='function')fabUpdate();}catch(x){}SCR.scrollTo(0,0);}
$('v-start').addEventListener('click',function(e){var b=e.target.closest('[data-sgo]');if(!b)return;setTab(b.dataset.sgo);try{history.replaceState({tab:b.dataset.sgo,pid:''},'','#'+b.dataset.sgo);}catch(x){}SCR.scrollTo(0,0);});
function headUpdate(){if(typeof fabUpdate==='function'){fabUpdate();if(typeof swClose==='function')swClose(true);}var x=APP.pid&&itemOf(APP.pid);$('apptitle').textContent=x?x.it.t:APPC[APP.tab].name;$('btnBack').hidden=!x;if(x){var lab=(APP.back&&APP.back.label)||APPC[APP.tab].name,bb=$('btnBack'),bl=bb.querySelector('.blbl');if(bl&&bl.textContent!==lab)bl.textContent=lab;bb.setAttribute('aria-label','Zurück zu '+lab);bb.title='Zurück zu '+lab;}document.title=(x?x.it.t+' · ':'')+'Roadbook Weihnachtspäckchenkonvoi';}
/* Herkunft merken: Der Zurück-Knopf nennt das Ziel (z. B. „Cockpit“ oder „Ausgaben“). */
function backOf(){if(!$('v-start').hidden)return {tab:APP.tab,pid:'',label:'Start'};var p=APP.pid&&itemOf(APP.pid);return {tab:APP.tab,pid:APP.pid||'',label:p?p.it.t:APPC[APP.tab].name};}
function openPanel(pid,push){var x=itemOf(pid);if(!x||!x.it.el)return;
 var bk=backOf();
 var fromRoot=x.tab===APP.tab&&!APP.pid&&$('v-start').hidden;
 var tabbed=false;if(x.tab!==APP.tab||!$('v-start').hidden){setTab(x.tab);tabbed=true;}if(!APP.pid)APP.scroll[APP.tab]=SCR.scrollTop;
 var sec=$('v-'+x.tab);sec.querySelectorAll('.panel.act').forEach(function(p){p.classList.remove('act');});x.it.el.classList.add('act');sec.classList.add('inpanel');APP.pid=pid;APP.back=push?bk:((history.state&&history.state.pid===pid&&history.state.back)||null);headUpdate();
 if(push){try{history.pushState({tab:x.tab,pid:pid,fromRoot:fromRoot,back:bk},'');}catch(e){}}
 if((pid==='abgaben'||pid==='ladeplan')&&!(tabbed&&x.tab==='paeckchen')){drawAbg();drawLadeplan();}if(pid==='vorschau')renderRoadbook();if(pid==='mfl')drawMfl();if(pid==='fahrzeuge'){drawFzImp();drawOhneFz();}if(pid==='bericht')drawBericht();if(pid==='konvoi')kRkFill();if(pid==='einst'){drawDev();try{drawMit();}catch(e){}}if(pid==='strecke'){hkFill();rkFill();drawStations();}
 try{xOpen(pid);}catch(e){}SCR.scrollTo(0,0);gestTip();uxRefresh();}
function closePanel(fromUser){if(fromUser&&history.state&&history.state.pid){history.back();return;}
 var sec=$('v-'+APP.tab);if(sec){sec.classList.remove('inpanel');sec.querySelectorAll('.panel.act').forEach(function(p){p.classList.remove('act');});}
 var was=APP.pid;try{xClose(was);}catch(e){}APP.pid='';APP.back=null;if(typeof pulseBack!=='undefined')pulseBack=null;headUpdate();tilesRefresh();if(was)SCR.scrollTo(0,APP.scroll[APP.tab]||0);}
$('btnBack').addEventListener('click',function(){closePanel(true);});
(function(){var vv=window.visualViewport;if(!vv)return;var upd=function(){var off=Math.max(0,Math.round(window.innerHeight-(vv.height+vv.offsetTop)));if(off>200)off=0;document.documentElement.style.setProperty('--kb',off+'px');};vv.addEventListener('resize',upd);vv.addEventListener('scroll',upd);SCR.addEventListener('scroll',upd,{passive:true});upd();})();
$('btnSet').addEventListener('click',function(){openPanel('einst',true);});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.setc [data-open]');if(b){e.preventDefault();openPanel(b.dataset.open,true);}});
$('btnHome').addEventListener('click',goStart);
function goStart(){showStart();try{history.replaceState({tab:APP.tab,pid:'',start:true},'',location.pathname+location.search);}catch(x){}}
document.querySelector('#tabbar .side-title').addEventListener('click',goStart);
TABS.forEach(function(k){
 var tab=$('tab-'+k),view=$('v-'+k);
 tab.setAttribute('aria-controls',view.id);
 view.setAttribute('role','tabpanel');view.setAttribute('aria-labelledby',tab.id);
});
$('tabbar').addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
 var tabs=TABS.map(k=>$('tab-'+k)).filter(b=>!b.hidden&&!b.disabled&&getComputedStyle(b).display!=='none');
 var i=tabs.indexOf(e.target);if(i<0)return;
 e.preventDefault();
 var step=e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1;
 var next=e.key==='Home'?tabs[0]:e.key==='End'?tabs[tabs.length-1]:tabs[(i+step+tabs.length)%tabs.length];
 if(next!==e.target){next.focus({preventScroll:true});next.click();}
});
$('tabbar').addEventListener('click',function(e){var b=e.target.closest('[data-tab]');if(!b)return;var t=b.dataset.tab;
 if(t===APP.tab&&$('v-start').hidden){
  if(!APP.pid){SCR.scrollTo({top:0,behavior:'smooth'});return;}
  if(history.state?.fromRoot){closePanel(true);return;}
 }
 if(APP.pid)closePanel(false);setTab(t);try{history.replaceState({tab:t,pid:''},'','#'+t);}catch(x){}SCR.scrollTo(0,0);});
/* aufklappbare Einträge in langen Listen */
var CL=[
 {c:'stations',item:'.st',hd:'.stl',key:function(el){return el.id;},sum:function(){return '';}},
 {c:'uedit',item:'.ubox',hd:'.stl',key:function(el){return 'u'+el.dataset.u;},sum:function(){return '';}},
 {c:'abr',item:'.abpos[data-arow]',hd:'.abph',key:function(el){return 'a'+el.dataset.arow;},sum:function(){return '';}},
 {c:'abglist',item:'.abg',hd:'.stl',key:function(el){return 'g'+el.dataset.id;},sum:function(){return '';},open:function(el){abgFill(el);}},
 {c:'fzedit',item:'.fzt',hd:'.fzhd',key:function(el){return 'f'+el.dataset.t+el.dataset.i;},sum:function(){return '';}},
 {c:'kedit',item:'.kcard',hd:'.stl',key:function(el){return 'k'+el.dataset.k;},sum:function(){return '';}},
 {c:'beitrlist',item:'.pcard',hd:'.stl',key:function(el){return 'b'+el.dataset.bid;},sum:function(){return '';}},
 {c:'brklist',item:'.brkc',hd:'.stl',key:function(el){return 'r'+el.dataset.bk;},sum:function(){return '';}},
 {c:'tank',item:'.tkc',hd:'.stl',key:function(el){return 't'+el.dataset.row;},sum:function(){return '';}},
 {c:'iedit',item:'.infob',hd:'.stl',key:function(el){return 'i'+el.dataset.info;},sum:function(){return '';}}];
var CLOPEN={},CLSEEN={},clLabelSeq=0;
function clSync(el){
 var control=el.querySelector('.clhd[role=button],.clToggle');
 if(control)control.setAttribute('aria-expanded',String(el.classList.contains('op')));
}
function clApply(cfg){var host=$(cfg.c);if(!host)return;var items=[].slice.call(host.querySelectorAll(cfg.item)).filter(function(el){return el.parentNode&&(cfg.item.indexOf('tr')===0||el.parentNode===host||el.parentNode.parentNode===host);});
 var seen=CLSEEN[cfg.c]||(CLSEEN[cfg.c]={}),first=!CLSEEN[cfg.c+'#'];CLSEEN[cfg.c+'#']=1;
 var fresh=items.filter(function(el){return !seen[cfg.key(el)];}),wasEmpty=!CLSEEN[cfg.c+'#n'];CLSEEN[cfg.c+'#n']=items.length;
 if(fresh.length===1&&(cfg.c==='abr'?(!first&&!ab.rows.find(r=>r.id===fresh[0].dataset.arow)?.art):(items.length===1||(!first&&!wasEmpty)))){items.forEach(function(el){CLOPEN[cfg.key(el)]=false;});CLOPEN[cfg.key(fresh[0])]=true;}
 items.forEach(function(el,i){var k=cfg.key(el);seen[k]=1;
  el.classList.add('cl');el.classList.toggle('op',!!CLOPEN[k]);el.dataset.clk=k;if(CLOPEN[k]&&cfg.open)cfg.open(el);
  var hd=cfg.hd?el.querySelector(cfg.hd):el.querySelector(':scope>.clbar');
  if(!hd){hd=document.createElement('div');hd.className='clbar';el.insertBefore(hd,el.firstChild);}
  if(!hd.querySelector('.clsum')){
   hd.classList.add('clhd');if(cfg.title){var tt=document.createElement('b');tt.className='cltitle';hd.appendChild(tt);}
   var s=document.createElement('span');s.className='clsum';hd.appendChild(s);
   if(hd.getAttribute('role')!=='button'){
    var toggle=document.createElement('button');toggle.type='button';toggle.className='clToggle';
    var caption=hd.querySelector('.stt,.cltitle');
    if(caption){if(!caption.id)caption.id='clLabel-'+(++clLabelSeq);toggle.setAttribute('aria-labelledby',caption.id);}
    else toggle.setAttribute('aria-label','Details zu Eintrag '+(i+1));
    var arrow=hd.querySelector('.clchev');if(arrow)toggle.appendChild(arrow);else toggle.innerHTML=ico('chev','clchev');
    hd.appendChild(toggle);
   }
  }
  clSync(el);
  var tt2=hd.querySelector('.cltitle');if(tt2)tt2.textContent=cfg.title(el);hd.querySelector('.clsum').textContent=cfg.sum(el);});}
CL.forEach(function(cfg){var host=$(cfg.c);if(!host)return;var pend=false,mo=new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;mo.disconnect();try{clApply(cfg);}finally{mo.takeRecords();mo.observe(host,{childList:true,subtree:true});}},0);});
 mo.observe(host,{childList:true,subtree:true});
 host.addEventListener('click',function(e){var hd=e.target.closest('.clhd');if(!hd)return;
  var inner=e.target.closest('input,select,textarea,button:not(.clToggle),a,label,details,summary,[contenteditable]');
  if(inner&&hd.contains(inner))return;
  var el=hd.closest('.cl');if(!el||!host.contains(el))return;
  if(cfg.item.indexOf('tr')===0&&window.innerWidth>720)return;
  var k=el.dataset.clk,o=!CLOPEN[k];if(o)host.querySelectorAll('.cl.op').forEach(function(x){if(x!==el){CLOPEN[x.dataset.clk]=false;x.classList.remove('op');clSync(x);}});CLOPEN[k]=o;if(o&&cfg.open)cfg.open(el);el.classList.toggle('op',o);clSync(el);
  if(o){var r=el.getBoundingClientRect();if(r.top<64)SCR.scrollTo(0,SCR.scrollTop+r.top-70);}});
 host.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('clhd')){e.preventDefault();e.target.click();}});
 host.addEventListener('input',function(e){var el=e.target.closest('.cl');if(!el)return;mo.disconnect();var hd=el.querySelector('.clsum');if(hd)hd.textContent=cfg.sum(el);var tt=el.querySelector('.cltitle');if(tt&&cfg.title)tt.textContent=cfg.title(el);mo.takeRecords();mo.observe(host,{childList:true,subtree:true});});
 mo.disconnect();clApply(cfg);mo.takeRecords();mo.observe(host,{childList:true,subtree:true});});

/* ---------- Gesten: nach links wischen = Löschen, „+“-Knopf = Hinzufügen ---------- */
var SWL=[
 {c:'stations',item:'.st',del:'[data-act="del"]'},{c:'uedit',item:'.ubox',del:'[data-uact="del"]'},
 {c:'abr',item:'.abpos[data-arow]',del:'[data-adel]'},{c:'abglist',item:'.abg',del:'[data-act="delabg"]'},
 {c:'kedit',item:'.kcard',del:'[data-delk]'},{c:'iedit',item:'.infob',del:'[data-act="idel"]'},
 {c:'fzedit',item:'.fzt',del:'[data-fzdel]',pre:function(b){b.dataset.ask='1';}},
 {c:'beitrlist',item:'.pcard',del:'[data-bdel2]',pre:function(b){bDelAsk=b.dataset.bdel2;}},{c:'tank',item:'.tkc',del:'[data-tkdel]'},{c:'brklist',item:'.brkc',del:'[data-brkdel]'}];
var SW={el:null,cfg:null,x0:0,y0:0,dx:0,lock:'',open:null};
function swBtn(){var b=$('swdel');if(!b){b=document.createElement('button');b.type='button';b.id='swdel';b.hidden=true;b.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/></svg><span>Löschen</span>';document.body.appendChild(b);
 b.addEventListener('click',function(){var o=SW.open;swClose(true);if(!o)return;var d=o.el.querySelector(o.cfg.del);if(!d)return;if(o.cfg.pre)o.cfg.pre(d);d.click();if(navigator.vibrate)try{navigator.vibrate(15);}catch(x){}});}return b;}
function swFind(t){for(var i=0;i<SWL.length;i++){var c=SWL[i],host=$(c.c);if(!host||!host.contains(t))continue;var el=t.closest(c.item);if(el&&c.c==='abglist')abgFill(el);if(el&&host.contains(el)&&el.querySelector(c.del))return {el:el,cfg:c};}return null;}
function swSet(el,x,anim){el.style.transition=anim?'transform .18s ease':'none';el.style.transform=x?'translateX('+x+'px)':'';}
function swClose(now){var o=SW.open;SW.open=null;var b=$('swdel');if(b)b.hidden=true;if(o&&o.el.isConnected){swSet(o.el,0,!now);setTimeout(function(){if(!SW.open||SW.open.el!==o.el){o.el.style.transition='';}},220);}}
function swOpen(f){var b=swBtn(),cur=parseFloat((/translateX\((-?[\d.]+)px\)/.exec(f.el.style.transform)||[0,0])[1])||0,r=f.el.getBoundingClientRect(),w=92,right=r.right-cur;SW.open=f;SW.oy=SCR.scrollTop;swSet(f.el,-w,true);
 b.style.top=r.top+'px';b.style.left=(right-w+4)+'px';b.style.width=(w-4)+'px';b.style.height=r.height+'px';b.hidden=false;}
document.addEventListener('touchstart',function(e){if(e.touches.length!==1){SW.el=null;return;}var t=e.target;
 if(SW.open&&!t.closest('#swdel')&&!SW.open.el.contains(t)){swClose();}
 if(t.closest('select,input,textarea,button,label,a,[contenteditable],.map,#swdel')){SW.el=null;return;}
 var f=swFind(t);if(!f){SW.el=null;return;}SW.el=f.el;SW.cfg=f.cfg;SW.x0=e.touches[0].clientX;SW.y0=e.touches[0].clientY;SW.dx=0;SW.lock='';SW.base=SW.open&&SW.open.el===f.el?-92:0;},{passive:true});
document.addEventListener('touchmove',function(e){if(!SW.el)return;var dx=e.touches[0].clientX-SW.x0,dy=e.touches[0].clientY-SW.y0;
 if(!SW.lock){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.4)SW.lock='h';else if(Math.abs(dy)>10){SW.lock='v';return;}else return;}
 if(SW.lock!=='h')return;e.preventDefault();SW.dx=dx;var x=Math.max(-140,Math.min(0,SW.base+dx));swSet(SW.el,x,false);if(SW.open&&SW.open.el===SW.el){$('swdel').hidden=true;}},{passive:false});
document.addEventListener('touchend',function(){if(!SW.el)return;var el=SW.el,cfg=SW.cfg,lock=SW.lock,x=SW.base+SW.dx;SW.el=null;if(lock!=='h')return;
 if(x<-46){swOpen({el:el,cfg:cfg});}else{if(SW.open&&SW.open.el===el)SW.open=null;swSet(el,0,true);}});
SCR.addEventListener('scroll',function(){if(SW.open&&Math.abs(SCR.scrollTop-SW.oy)>40)swClose();},{passive:true});
window.addEventListener('resize',function(){if(SW.open)swClose(true);});
/* „+“-Knopf je Bereich */
var FABC={fahrzeuge:[['Pkw','[data-fzadd="pkw"]'],['Lkw','[data-fzadd="lkw"]'],['Reisebus','[data-fzadd="bus"]']],
 strecke:[['Stopp','#addstop']],
 unterkunft:[['Unterkunft','#addunterkunft']],kontakte:[['Ansprechpartner','#addk']],
 infos:[['Leere Infoseite','#addinfo'],['Vorlagen einfügen','#addinfotpl']],beitraege:[['Person','#beitrNeu']],
 abgaben:[['Per Sprache erfassen','[data-voice]'],['Abgabe von Hand','#addabg']],ladeplan:[['Abgabe per Sprache','[data-voice]']],bericht:[['Kontakt vor Ort','#brkadd'],['Punkt: Was gut lief','[data-bladd="gut"]'],['Punkt: Nicht so gut','[data-bladd="schlecht"]'],['Idee fürs nächste Jahr','[data-bladd="ideen"]']],auslagen:[['Position','#ab-add']],tank:[['Tankeintrag','#tkadd']]};
function fabUpdate(){var f=$('fab');if(!f)return;var c=APP.pid&&FABC[APP.pid];f.hidden=!c;$('fabmenu').hidden=true;f.setAttribute('aria-expanded','false');
 if(c)f.setAttribute('aria-label',c.length===1?c[0][0]+' hinzufügen':'Hinzufügen');}
function fabDo(sel){var active=itemOf(APP.pid),t=active&&active.it.el&&active.it.el.querySelector(sel);$('fabmenu').hidden=true;$('fab').setAttribute('aria-expanded','false');
 if(!t){toast(APP.pid==='tank'?'Bitte zuerst oben ein Fahrzeug wählen.':'Hinzufügen ist hier gerade nicht möglich.');return;}
 if(t.tagName==='INPUT'){t.scrollIntoView({block:'center',behavior:'smooth'});t.focus();return;}
 if(t.disabled){toast('Hinzufügen ist hier gerade nicht möglich.');return;}
 t.click();setTimeout(function(){var sec=$('v-'+APP.tab),ops=sec?sec.querySelectorAll('.panel.act .cl.op'):[],el=ops[ops.length-1];if(el)el.scrollIntoView({block:'start',behavior:'smooth'});},80);}
(function(){var f=document.createElement('button');f.type='button';f.id='fab';f.hidden=true;f.setAttribute('aria-haspopup','menu');
 f.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';document.body.appendChild(f);
 var m=document.createElement('div');m.id='fabmenu';m.hidden=true;m.setAttribute('role','menu');document.body.appendChild(m);
 f.addEventListener('click',function(){var c=FABC[APP.pid];if(!c)return;if(c.length===1){fabDo(c[0][1]);return;}
  if(!m.hidden){m.hidden=true;f.setAttribute('aria-expanded','false');return;}
  m.innerHTML='<div class="fmh">Hinzufügen</div>'+c.map(function(x,i){return '<button type="button" role="menuitem" data-fi="'+i+'">'+esc(x[0])+'</button>';}).join('');m.hidden=false;f.setAttribute('aria-expanded','true');var b=m.querySelector('button');if(b)b.focus();});
 m.addEventListener('click',function(e){var b=e.target.closest('[data-fi]');if(b)fabDo(FABC[APP.pid][+b.dataset.fi][1]);});
 document.addEventListener('click',function(e){if(!m.hidden&&!e.target.closest('#fab,#fabmenu')){m.hidden=true;f.setAttribute('aria-expanded','false');}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){m.hidden=true;f.focus();}});})();
function gestTip(){if(!('ontouchstart' in window)||!FABC[APP.pid])return;try{if(localStorage.getItem('roadbook-tip-gesten'))return;localStorage.setItem('roadbook-tip-gesten','1');}catch(e){return;}
 toast('Mit + hinzufügen. Zum Löschen nach links wischen.',5000);}

/* ---------- Steuerelemente: Zähler, Filter, Kurzinfos ---------- */
document.addEventListener('click',function(e){var b=e.target.closest('.stb');if(!b)return;var inp=$(b.dataset.for);if(!inp||inp.disabled)return;
 var mn=num(inp.min)||0,mx=inp.max?num(inp.max):999,cur=inp.value===''?(num(inp.placeholder)||mn):num(inp.value);
 var v=Math.max(mn,Math.min(mx,Math.round(cur+num(b.dataset.sd))));inp.value=String(v);
 inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));});
document.querySelectorAll('.stepico[data-t]').forEach(function(x){x.innerHTML=FZSVG[x.dataset.t]||'';});
function fahrtSum(){var el=$('fahrtsum');if(!el)return;el.textContent=[(S.speed||70)+' km/h',(S.dwell!==''&&S.dwell!=null?S.dwell:30)+' Min. Pause',(S.fahrer||3)+' Fahrer/Lkw'].join(' · ');}
document.querySelectorAll('.seg [data-bo]').forEach(function(b){b.addEventListener('click',function(){var on=b.dataset.bo==='1',cb=$('beitrOffen');
 b.parentNode.querySelectorAll('[data-bo]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});if(cb.checked!==on){cb.checked=on;cb.dispatchEvent(new Event('change'));}});});
document.addEventListener('click',function(e){if(e.target.id==='ab-goexp'){var x=document.querySelector('.abend');if(x)x.scrollIntoView({behavior:'smooth',block:'start'});}});
function uxRefresh(){fahrtSum();var rs=$('rsum');if(rs){if(UITRIP){var R=withTrip(S.rueck,sched);rs.textContent=R.total>0?'Rückfahrt: '+kmf(R.total)+' · '+hm(R.drive)+' Fahrzeit':'Rückfahrt: noch keine Route berechnet';}else{var t=sumTxt('sum',2);rs.textContent=t||'Noch keine Route berechnet';}}}
setInterval(function(){if(APP.pid==='konvoi'||APP.pid==='strecke')uxRefresh();},1200);

/* ---------- Rückfahrt: Umschalter und Kopf ---------- */
function kRkFill(){var R=S.rueck;if(!R)return;var a=document.activeElement;if(a!==$('kdate2'))$('kdate2').value=R.date||'';if(a!==$('ktime2'))$('ktime2').value=R.time||'';var h=$('khint2');if(h)h.textContent=(R.date&&S.date&&R.date<S.date)?'Die Rückfahrt liegt vor der Hinfahrt. Bitte das Datum prüfen.':(rueckOn()?'Wird als Abfahrt der Rückfahrt in die Planung übernommen.':'Wird als Abfahrt der Rückfahrt übernommen. Die Strecke der Rückfahrt planst du unter „Strecke und Stopps“.');}
function rkFill(){var R=S.rueck;if(!R)return;kRkFill();if(document.activeElement!==$('rdate'))$('rdate').value=R.date||'';if(document.activeElement!==$('rtime'))$('rtime').value=R.time||'';
 $('rkinfo').innerHTML='Start: <b>'+esc(R.start.name||'offen')+'</b> '+(R.startOwn?'(geändert)':'(Ziel der Hinfahrt)')+' · Ziel: <b>'+esc(R.ziel.name||'offen')+'</b> '+(R.zielOwn?'(geändert)':'(Start der Hinfahrt)')+'. Start und Ziel kannst du unten ändern.';
 $('rkReset').hidden=!(R.startOwn||R.zielOwn);rkOffer();}
function rkMatch(o){var R=S.rueck;return R.vias.findIndex(function(v){return v.from===o.id||(v.name&&v.name===o.name&&v.lat===o.lat&&v.lon===o.lon);});}
function rkOffer(){var el=$('rkoffer'),R=S.rueck;if(!el||!R)return;var L=S.vias.slice().reverse();if(!L.length){el.innerHTML='';return;}
 var inN=L.filter(function(o){return rkMatch(o)>=0;}).length;
 el.innerHTML='<div class="rko"><div class="rkoh"><div class="rkot"><b>Stopps der Hinfahrt</b><p>In umgekehrter Reihenfolge. Tippe auf einen Stopp, um ihn für die Rückfahrt zu übernehmen. Tippe erneut darauf, um ihn zu entfernen.</p></div>'
  +(inN<L.length?'<button type="button" class="mini" data-rkall="1">Alle übernehmen</button>':'')+'</div><div class="rkochips">'
  +L.map(function(o){var on=rkMatch(o)>=0,ty=o.type||'halt';return '<button type="button" class="rkoc t-'+esc(ty)+'" data-rko="'+esc(o.id)+'" aria-pressed="'+on+'"><span class="stdot">'+stIco(ty)+'</span><span class="rkon">'+esc(o.name||label({k:'via',o:o})||'Stopp')+'</span>'+(on?'<span class="rkok">✓</span>':'<span class="rkok">+</span>')+'</button>';}).join('')+'</div></div>';}
function rkToggle(id){var R=S.rueck,L=S.vias.slice().reverse(),o=L.find(function(x){return String(x.id)===String(id);});if(!o)return;var ix=rkMatch(o);
 if(ix>=0){R.vias.splice(ix,1);var a=num(R.legKm[ix]),b=num(R.legKm[ix+1]);R.legKm.splice(ix,2,a&&b?a+b:0);}
 else{var rank=L.indexOf(o),pos=R.vias.length;for(var i=0;i<R.vias.length;i++){var src=L.findIndex(function(x){return rkMatch(x)===i;});if(src>rank){pos=i;break;}}
  var c=clone(o);c.id=rid();c.from=o.id;R.vias.splice(pos,0,c);if(R.legKm.length<R.vias.length)R.legKm.splice(pos,1,0,0);}
 while(R.legKm.length<R.vias.length+1)R.legKm.push(0);R.legKm.length=R.vias.length+1;R.route=null;touch('rueck');rkFill();drawStations();renderRoadbook();}
$('rkoffer').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.dataset.rko){rkToggle(b.dataset.rko);return;}
 if(b.dataset.rkall){S.vias.slice().reverse().forEach(function(o){if(rkMatch(o)<0)rkToggle(o.id);});toast('Alle Stopps der Hinfahrt für die Rückfahrt übernommen. Bitte die Route der Rückfahrt neu berechnen.');}});
function setTripUI(on){UITRIP=!!on;if(rueckSync())touch('rueck');document.querySelectorAll('.seg.trip [data-trip]').forEach(function(b){b.setAttribute('aria-pressed',String((b.dataset.trip==='1')===UITRIP));});
 $('rkhead').hidden=!UITRIP;$('hkhead').hidden=!!UITRIP;hkFill();$('rmsg').innerHTML='';if(UITRIP)rkFill();drawStations();if(typeof uxRefresh==='function')uxRefresh();}
document.querySelectorAll('.seg.trip [data-trip]').forEach(function(b){b.addEventListener('click',function(){setTripUI(b.dataset.trip==='1');});});
$('rdate').addEventListener('input',function(){S.rueck.date=this.value;touch('rueck');kRkFill();renderRoadbookSoon();});
function hkFill(){var a=document.activeElement;if(a!==$('hdate'))$('hdate').value=S.date||'';if(a!==$('htime'))$('htime').value=S.time||'';}
$('hdate').addEventListener('input',function(){var d=$('date');d.value=this.value;d.dispatchEvent(new Event('input',{bubbles:true}));});
$('htime').addEventListener('input',function(){var d=$('time');d.value=this.value;d.dispatchEvent(new Event('input',{bubbles:true}));});
var stRedraw=function(){clearTimeout(stRedraw.t);stRedraw.t=setTimeout(function(){var ae=document.activeElement;if(ae&&$('stations')&&$('stations').contains(ae))return;try{drawStations();}catch(x){}},250);};
$('date').addEventListener('input',function(){hkFill();kRkFill();stRedraw();});$('time').addEventListener('input',function(){hkFill();stRedraw();});$('rdate').addEventListener('input',stRedraw);$('rtime').addEventListener('input',stRedraw);$('kdate2').addEventListener('input',stRedraw);$('ktime2').addEventListener('input',stRedraw);
$('kdate2').addEventListener('input',function(){S.rueck.date=this.value;touch('rueck');rkFill();renderRoadbookSoon();});
$('ktime2').addEventListener('input',function(){S.rueck.time=this.value;touch('rueck');rkFill();renderRoadbookSoon();});
$('rtime').addEventListener('input',function(){S.rueck.time=this.value;touch('rueck');kRkFill();renderRoadbookSoon();});
$('rkReset').addEventListener('click',function(){S.rueck.startOwn=false;S.rueck.zielOwn=false;rueckSync();touch('rueck');rkFill();drawStations();renderRoadbook();});
$('rkCopy').addEventListener('click',function(){var R=S.rueck;if(R.vias.length&&this.dataset.ask!=='1'){this.dataset.ask='1';this.textContent='Vorhandene Rückfahrt-Stopps ersetzen?';var b=this;setTimeout(function(){b.dataset.ask='';b.textContent='Stopps der Hinfahrt umgekehrt übernehmen';},4000);return;}
 this.dataset.ask='';this.textContent='Stopps der Hinfahrt umgekehrt übernehmen';
 R.vias=S.vias.slice().reverse().map(function(v){var c=clone(v);c.id=rid();c.from=v.id;return c;});var lk=(S.legKm||[]).slice();R.legKm=lk.length===S.vias.length+1?lk.reverse():[0];R.route=null;
 touch('rueck');rkFill();drawStations();renderRoadbook();toast(R.vias.length+(R.vias.length===1?' Stopp':' Stopps')+' der Hinfahrt in umgekehrter Reihenfolge übernommen. Bitte die Route der Rückfahrt neu berechnen.');});

function initAll(){drawCoverPrev();drawTourSel();drawBeitr();drawUnterkunft();drawTank();fillFields();drawK();drawInfos();drawTeams();drawStations();renderRoadbook();drawBest();drawAbg();calcPk();drawLadeplan();applyRole();try{kRkFill();hkFill();}catch(x){}}
if(LOGO){$('logo').src=LOGO;$('logo').hidden=false;$('stlogo').src=LOGO;$('stlogo').hidden=false;}
initAll();appInit();(function(){var h=(location.hash||'').slice(1);if(h&&(TABS.indexOf(h)>=0||h==='tanken'||h==='roadbook'))setTab(h);else setTab('cockpit');history.replaceState({tab:APP.tab,pid:APP.pid||''},'');})();
if('serviceWorker' in navigator&&window.isSecureContext){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
/* Portable encrypted snapshots. Each attachment is authenticated separately.
   Frame position and a random salt bind all files to this specific snapshot. */
const vaultMagic='WPKB01',vaultEncoder=new TextEncoder();
function vaultYear(){return new Date().getFullYear()}
function vaultAccess(){if(C.konvoi&&C.role==='helfer')throw Error('Nur für die Planung verfügbar.')}
function vaultPrivate(){
 vaultAccess();
 if(C.konvoi||readStore()?.code)throw Error('Wiederherstellung nur im privaten, nicht verbundenen Roadbook möglich. Die gemeinsame Mappe bleibt unverändert.');
}
async function vaultKey(password,salt){
 const base=await crypto.subtle.importKey('raw',vaultEncoder.encode(password),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,hash:'SHA-256',iterations:600000},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
function vaultJson(s){
 return JSON.parse(s,(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw Error('Ungültiger Schlüssel');return v});
}
function vaultList(plan,bill){
 return [...bill.belege.map(meta=>({bill:true,meta})),...plan.abgaben.flatMap(a=>(a.fotos||[]).map(meta=>({bill:false,meta})))];
}
async function vaultCreate(password,progress=()=>{}){
 vaultAccess();
 if(password.length<12)throw Error('Bitte mindestens 12 Zeichen verwenden.');
 const scope=mobileScope(),verified=await verifyDevice();
 if(verified.missing||verified.signature!==deviceSignature())throw Error('Anhänge fehlen. Bitte zuerst online abgleichen.');
 const salt=crypto.getRandomValues(new Uint8Array(16)),key=await vaultKey(password,salt);
 if(scope!==mobileScope())throw Error('Mappe gewechselt.');
 const plan=clone(S),bill=clone(ab);delete bill.share;delete bill._pending;
 const manifest={year:vaultYear(),date:new Date().toISOString(),plan,bill,maps:clone(M||{})};
 const files=vaultList(plan,bill),parts=[vaultEncoder.encode(vaultMagic),salt];
 let index=0;
 async function seal(data){
  const iv=crypto.getRandomValues(new Uint8Array(12)),additionalData=vaultEncoder.encode(vaultMagic+'-'+index++);
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData},key,data);
  const size=new DataView(new ArrayBuffer(4));size.setUint32(0,encrypted.byteLength);
  parts.push(size.buffer,iv,encrypted);
 }
 await seal(vaultEncoder.encode(JSON.stringify(manifest)));
 for(const {bill:isBill,meta} of files){
  if(scope!==mobileScope())throw Error('Mappe gewechselt.');
  const o=await localAttachment(isBill,meta.id);
  if(!await deviceBytesOK(meta,o))throw Error('Datei fehlt oder wurde geändert. Erneut sichern.');
  progress('Sichere Anhang '+index+' von '+files.length);await seal(o.data);
 }
 if(scope!==mobileScope()||verified.signature!==deviceSignature())throw Error('Mappe oder Anlagen geändert. Bitte erneut sichern.');
 return new Blob(parts,{type:'application/octet-stream'});
}
async function vaultRead(blob,password,progress=()=>{}){
 vaultAccess();
 const head=new Uint8Array(await blob.slice(0,22).arrayBuffer());
 if(head.length!==22||new TextDecoder().decode(head.slice(0,6))!==vaultMagic)throw Error('Keine passende WPK-Sicherung.');
 const key=await vaultKey(password,head.slice(6));let cursor=22;
 async function frame(index){
  if(cursor+16>blob.size)throw Error('Sicherung unvollständig.');
  const header=await blob.slice(cursor,cursor+16).arrayBuffer(),n=new DataView(header).getUint32(0);
  const iv=new Uint8Array(header,4),additionalData=vaultEncoder.encode(vaultMagic+'-'+index);
  cursor+=16;
  if(n<16||cursor+n>blob.size||n>128*1024*1024)throw Error('Ungültige Blockgröße.');
  const payload=blob.slice(cursor,cursor+n);cursor+=n;
  const read=async()=>{try{return await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData},key,await payload.arrayBuffer())}catch{throw Error('Falsches Passwort oder beschädigte Sicherung.')}};
  return read;
 }
 const data=vaultJson(new TextDecoder().decode(await (await frame(0))()));
 if(data.year!==vaultYear()||data.plan?.mf?.year&&+data.plan.mf.year<vaultYear())throw Error('Sicherung aus einem anderen Jahr. Die Jahreslöschung bleibt wirksam.');
 if(!Array.isArray(data.plan?.abgaben)||!Array.isArray(data.bill?.rows)||!Array.isArray(data.bill?.belege)||!Array.isArray(data.bill.fn)||!data.plan.start||!data.plan.ziel||!data.maps)throw Error('Ungültige Sicherungsstruktur.');
 const files=vaultList(data.plan,data.bill);
 for(let i=0;i<files.length;i++){
  progress('Prüfe Anhang '+(i+1)+' von '+files.length);
  const f=files[i];f.read=await frame(i+1);
  if(!await deviceBytesOK(f.meta,{data:await f.read()}))throw Error('Datei beschädigt.');
 }
 if(cursor!==blob.size)throw Error('Unerwartete Daten am Dateiende.');
 return {data,files};
}
async function vaultRestore(snapshot,progress=()=>{}){
 vaultPrivate();
 const {data,files}=snapshot;
 if(data.year!==vaultYear())throw Error('Jahr nicht mehr aktuell.');
 const start=JSON.stringify([S,ab]),before=[KEY,AKEY,MKEY].map(k=>[k,localStorage.getItem(k)]),staged=[];
 const old=deviceManifest();let committing=false;
 try{
  for(const f of files){
   vaultPrivate();
   const id=(f.bill?'':'foto-')+rid(),content=await f.read();
   const o={id,data:content,mime:f.meta.type==='pdf'?'application/pdf':f.meta.mime||'image/jpeg'};
   await (f.bill?bTx:fTx)('readwrite',st=>st.add(o));
   staged.push({id,bill:f.bill});f.meta.id=id;delete f.meta.mem;delete f.meta.up;
   if(!await deviceBytesOK(f.meta,await localAttachment(f.bill,id)))throw Error('Schreibprüfung fehlgeschlagen.');
   progress('Übernehme Datei '+staged.length+' von '+files.length);
  }
  vaultPrivate();
  if(start!==JSON.stringify([S,ab])||before.some(([k,v])=>localStorage.getItem(k)!==v)||data.year!==vaultYear())throw Error('Lokale Daten geändert. Bitte erneut prüfen.');
  delete data.bill._pending;delete data.bill.share;
  const entries=[[MKEY,data.maps],[AKEY,data.bill],[KEY,data.plan]];
  committing=true;
  for(const [k,v] of entries)localStorage.setItem(k,JSON.stringify(v));
 }catch(e){
  if(committing){for(const [k] of before)localStorage.removeItem(k);for(const [k,v] of before)if(v!==null)localStorage.setItem(k,v)}
  for(const x of staged)await (x.bill?bDel:fDel)(x.id);
  throw e;
 }
 for(const x of old)await (x.bill?bDel:fDel)(x.meta.id);
}
/* Check the current tour, including the files actually present on this device. */
function departureRows(stock,hints){
 const rows=[],put=(title,detail,cmd,ok)=>rows.push({title,detail,cmd,ok:!!ok});
 const plan=fpPlanCached(),vehicles=fzRows(),open=vehicles.filter(v=>!v.o.kz||!filledFz(v));
 const gaps=plan.veh.reduce((n,v)=>n+plan.stages.filter(s=>!v.plan[s.key]||v.plan[s.key]==='-').length,0);
 const rooms=uList(),roomIssues=rooms.filter(u=>{const t=uStats(u);return t.open.length||t.dup.length||!u.von||!u.bis||u.bis<=u.von});
 const dues=bList(),unpaid=dues.filter(e=>!e.paid).length;
 const lists=chkVehs().filter(v=>v.k!=='_').map(v=>chkProg(v.k)),checks=lists.reduce((s,x)=>s+x.t-x.n,0);
 const tasks=(S.aufgaben||[]).filter(t=>!t.done&&(!t.due||t.due<=(S.date||zYmd(new Date()))));
 put('Abfahrt', [S.date,S.time].filter(Boolean).join(' · ')||'Termin fehlt','go-konvoi',S.date&&S.time);
 put('Strecke', [S.start.name,S.ziel.name].filter(Boolean).join(' → ')||'Start und Ziel fehlen','go-strecke',S.start.name&&S.ziel.name&&sched().total>0);
 put('Fahrzeuge',vehicles.length?open.length+' von '+vehicles.length+' Kennzeichen offen':'Keine Fahrzeuge','go-fahrzeuge',vehicles.length&&!open.length);
 put('Fahrerplan',plan.veh.length&&plan.stages.length?gaps+' offene Zuordnungen':'Plan fehlt','go-fahrplan',plan.veh.length===vehicles.length&&plan.veh.length&&plan.stages.length&&!gaps);
 if(rooms.length)put('Zimmer & Termine',roomIssues.length+' von '+rooms.length+' Unterkünften prüfen','go-unterkunft',!roomIssues.length);
 if(dues.length)put('Mitfahrerbeiträge',unpaid+' von '+dues.length+' offen','go-beitraege',!unpaid);
 if(lists.length)put('Fahrzeug-Checklisten',checks+' Punkte offen','check',!checks);
 if(stock.rows.length||stock.load)put('Ladung',stock.load+' geladen · '+stock.left+' übrig','go-ladeplan',stock.load>0&&stock.left>=0&&!stock.orphan&&!stock.loose&&(!stock.rows.length||sumObj(palAll())===stock.load));
 put('Aufgaben bis Abfahrt',tasks.length+' offen','tasks',!tasks.length);
 put('Weitere Prüfhinweise',plural(hints.length,'Hinweis','Hinweise'),'alerts',!hints.length);
 return rows;
}
function syncDetails(){
 const changes=new Set([...Object.keys(C.dirty),...sendingSections,...Object.keys(AS.dirty),...Object.keys(AS.sending)]);
 const labels=new Map();
 for(const k of changes){
  const n=k.startsWith('abr:')?(k.includes(':b:')?'Belege':k.includes(':p:')?'Ausgaben':'Abrechnung'):secName(k);
  labels.set(n,(labels.get(n)||0)+1);
 }
 const waiting=C.konvoi?deviceManifest().filter(f=>!f.meta.up).length:0;
 if(waiting)labels.set('Dateien zum Hochladen',waiting);
 if(deviceReadErrors.size)labels.set('Nicht lesbare Bereiche',deviceReadErrors.size);
 return [...labels];
}
function deviceReport(){
 const details=syncDetails(),files=deviceResult;
 return {at:Date.now(),checked:deviceLast||0,open:details.reduce((s,x)=>s+x[1],0),files:files?.signature===deviceSignature()?files.missing:null,failed:!!(C.readFailed||deviceFailed||storageIssues.size)};
}
function trackDevice(force=false){
 if(!C.subOk||!C.chan?.track||!C.konvoi||C.offlineSid||!navigator.onLine)return;
 const report=deviceReport(),sig=JSON.stringify({...report,at:0});
 if(!force&&trackDevice.session===C.chan&&trackDevice.sig===sig)return;
 trackDevice.session=C.chan;trackDevice.sig=sig;
 Promise.resolve(C.chan.track(report)).catch(()=>{trackDevice.sig=''});
}
function otherDevices(){
 const st=C.subOk&&C.chan?.presenceState?.()||{},out=[];
 for(const [key,devices] of Object.entries(st))if(key!==C.deviceKey){
  for(const d of devices){
   const valid=Number.isFinite(d.checked)&&d.checked>0&&d.checked<=Date.now()+60000;
   const stamp=valid?new Date(d.checked).toLocaleString('de-DE'):'Kein bestätigter Stand';
   out.push([key.split('#')[0].slice(0,48)||'Gast',stamp+(d.failed?' · Fehler':Number.isInteger(d.open)?' · '+d.open+' offen':'')+(Number.isInteger(d.files)?' · '+d.files+' Dateien fehlen':' · Dateien ungeprüft')]);
  }
 }
 return out;
}
function storageWarning(estimate){
 const free=estimate?.quota-estimate?.usage;
 return Number.isFinite(free)&&(free<33554432||free<estimate.quota*.1);
}
function revisionFields(local,remote){
 const result=[];
 function walk(a,b,p,depth){
  if(result.length>=30||JSON.stringify(a)===JSON.stringify(b))return;
  if(depth<4&&a&&b&&typeof a==='object'&&typeof b==='object'){
   for(const k of new Set([...Object.keys(a),...Object.keys(b)]))walk(a[k],b[k],p?p+' › '+k:k,depth+1);
  }else result.push(p||'Gesamter Eintrag');
 }
 walk(local,remote,'',0);return result;
}
async function tripPackage(includePdf,stock){
 vaultAccess();
 const scope=mobileScope(),zip=new (await needLib('zip'))();if(scope!==mobileScope())throw Error('Mappe gewechselt.');
 const options={...pdfOpt(),trip:'both',et:true,info:true,fp:true,li:true,sp:true,fahrer:true,tank:true,notes:true};
 const rows=stock.rows.map(r=>[r.name,r.load,r.used,r.net,r.left]);
 const pallets=[];
 for(const truck of lkwList()){
  const data=S.paletten[lkwKey(truck)]||{};
  for(const [pos,p] of Object.entries(data))pallets.push([lkwName(truck),pos,sumObj(p.pk||{})]);
 }
 const table=(headers,data)=>'<table><thead><tr>'+headers.map(t=>'<th>'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+data.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const stops=fpPdfRows().map(r=>[r.e,r.w,r.t,r.d]);
 const extra='<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unterwegs</title><style>body{font:16px system-ui;color:#183346;margin:5%;max-width:980px}table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:7px;border:1px solid #abb;text-align:left;overflow-wrap:anywhere}tr:nth-child(even){background:#eff6f5}h2{margin-top:2em}a{color:#13665b}</style><h1>'+esc(S.name||'WPK')+' · '+esc(S.tour||regionOf())+'</h1><p>Stand '+esc(new Date().toLocaleString('de-DE'))+' · intern und vertraulich</p><p><a href="Roadbook.html">Roadbook, Kontakte, Unterkünfte und Sprachhilfe</a></p>'+(includePdf?'<p><a href="Roadbook.pdf">PDF öffnen</a></p>':'')+'<h2>Fahrerplan</h2>'+table(['Etappe','Strecke','Abfahrt','Fahrer'],stops)+'<h2>Bestand nach Fahrzeug</h2>'+table(['Lkw','Geladen','Abgabe','Saldo Umladungen','Rest'],rows)+'<p>Gesamtbestand · '+stock.left+' Päckchen</p><h2>Ladeplan bei Beladung</h2>'+table(['Lkw','Stellplatz','Päckchen'],pallets)+'<p>Stellplätze zeigen die ursprüngliche Beladung. Abgaben und Umladungen sind in der Restmenge enthalten.</p></html>';
 const html=await buildRoadbookHtml(options);
 zip.file('Start.html',extra);zip.file('Roadbook.html',html);
 if(includePdf)zip.file('Roadbook.pdf',await buildPdf(options));
 if(scope!==mobileScope())throw Error('Bereich geändert. Paket bitte neu erstellen.');
 return zip.generateAsync({type:'blob',compression:'DEFLATE',compressionOptions:{level:4}});
}
/* One expense per fill. The tank entry owns quantity, odometer and payment. */
function fuelArt(was){return ({D:'Diesel',B:'Benzin',A:'AdBlue',M:'LKW Streckenmaut',S:'Sonstiges'})[was]||'Sonstiges'}
function fuelType(art){return ({Diesel:'D',Benzin:'B',AdBlue:'A'})[art]||''}
function paidDirect(r){return ['Org','DKV','Tankpool'].includes(r.payment)}
function fuelLookup(id){
 if(!id)return null;
 for(const [key,t] of Object.entries(S.tank||{})){const row=t.rows?.find(x=>x.id===id);if(row)return {row,key,t}}
 return null;
}
function fuelPartner(id){return ab.rows.find(r=>r.fuelId===id)}
function fuelMatch(r,t){return r.datum===t.datum&&curOf(r)===(t.waeh||'EUR')&&Math.abs(moneyNumber(r.betrag)-moneyNumber(t.betrag))<.005}
function fuelExpense(r,t,key){
 const currency=t.waeh||'EUR',was=curOf(r);
 if(was!==currency||r.datum!==t.datum&&r.rateSource){
  r.kurs=ABR_CUR.find(c=>c[0]===currency)?.[1]||'';delete r.rateSource;
 }
 Object.assign(r,{datum:t.datum,bez:t.firma||t.ort||'Tankstelle',art:fuelArt(t.was),betrag:t.betrag,cur:currency,land:t.land||'',payment:t.bez||'',vehicle:key,fuelId:t.id});
}
function fuelChange(t){
 const expense=fuelPartner(t.id);if(!expense)return;
 fuelExpense(expense,t,tkSel);
 abSave();drawAbrKeep();
}
function fuelConsistent(){
 const seen=new Set();
 for(const r of ab.rows){
  if(!r.fuelId)continue;
  const entry=fuelLookup(r.fuelId),t=entry?.row;
  if(seen.has(r.fuelId)||!t||!t.bez||!fuelMatch(r,t)||r.art!==fuelArt(t.was)||(t.bez||'')!==(r.payment||''))return false;
  seen.add(r.fuelId);
 }
 return true;
}
function financeDialog(title,html){
 const d=document.createElement('dialog');d.className='financeDialog';d.style.cssText='margin:auto;width:min(94vw,560px);padding:16px;border:none;border-radius:16px;max-height:88dvh;overflow:auto;overflow-wrap:anywhere';
 d.innerHTML='<header class="row"><h2 style="margin:0;flex:1">'+esc(title)+'</h2><button type="button" data-fin-close>Schließen</button></header>'+html+'<p role="status"></p>';
 document.body.append(d);d.querySelector('[data-fin-close]').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();return d;
}
function vehicleOptions(selected){
 return opts(fzRows().map(x=>[tkKeyOf(x),fpVehName(x)]),selected,'Kein Fahrzeug');
}
function fuelTransfer(id){
 const found=fuelLookup(id);if(C.konvoi&&C.role==='helfer')return;
 if(!found||found.key!==tkSel)return;
 const {key,row:t}=found,prior=fuelPartner(id);
 if(prior&&fuelConsistent()){focusCost(prior.id);return}
 if(!t.datum||!(moneyNumber(t.betrag)>0)||!t.bez)return toast('Bitte Datum, Betrag und Zahlungsart ergänzen.');
 const matches=ab.rows.filter(r=>!r.fuelId&&fuelMatch(r,t)&&(!r.vehicle||r.vehicle===key));
 const cur=t.waeh||'EUR',fixed=ABR_CUR.find(c=>c[0]===cur)?.[1],session=receiptScope(),baseline=JSON.stringify([t,ab.rows]);
 const d=financeDialog('Tankprotokoll und Abrechnung','<p>'+esc([t.firma,t.datum,fuelArt(t.was),tkAmt(t),tkLab(t.bez,TKPAY)].filter(Boolean).join(' · '))+'</p>'+
 '<p>'+ (paidDirect({payment:t.bez})?'Direkt bezahlt · nur Kosten, keine persönliche Erstattung.':'Betrag wird in die Erstattung aufgenommen.')+'</p>'+
 '<form><label>Zuordnung<select name="dest" required>'+(prior?opts([[prior.id,'Verknüpfte Position aktualisieren']],prior.id):opts(matches.map(r=>[r.id,'Nr. '+r.beleg+' · '+r.bez]),matches.length===1?matches[0].id:'',matches.length?'Treffer prüfen':'Bitte wählen')+'<option value="@new" '+(!matches.length?'selected':'')+'>Neue Position</option>')+'</select></label>'+
 '<label>Kurs je Euro<input name="rate" required inputmode="decimal" value="'+esc(fixed||prior?.kurs||(matches.length===1?matches[0].kurs:'')||'')+'" '+(fixed?'readonly':'')+'></label><small></small><p>Beim Verknüpfen übernimmt die Position Datum, Art, Tankstelle, Betrag und Zahlungsart aus dem Tankprotokoll. Belege bleiben erhalten.</p><button class="primary">Bestätigen</button></form>');
 const form=d.querySelector('form'),rate=form.elements.rate;
 if(!fixed&&!rate.value)riReference(t.datum,cur).then(result=>{if(result&&!rate.value){rate.value=result.rate;form.querySelector('small').textContent='Frankfurter · '+t.datum+' · Kurs prüfen'}});
 form.onsubmit=e=>{
  e.preventDefault();
  const fail=text=>d.querySelector('[role=status]').textContent=text;
  if(session!==receiptScope()||fuelLookup(id)?.row!==t||baseline!==JSON.stringify([t,ab.rows]))return fail('Daten geändert. Bitte erneut öffnen.');
  const kurs=moneyNumber(rate.value);if(!(kurs>0))return fail('Positiven Kurs eintragen.');
  const dest=form.elements.dest.value,create=dest==='@new';
  if(create&&matches.length&&!confirm('Es gibt bereits passende Ausgaben. Wirklich eine weitere Position anlegen?'))return;
  const r=create?{id:'tk-'+t.id,t:Date.now(),tour:tkParse(key).t||'',info:'',beleg:Math.max(0,...ab.rows.map(x=>+x.beleg||0))+1}:{...ab.rows.find(x=>x.id===dest)};
  if(!r.id||create&&ab.rows.some(x=>x.id===r.id))return fail('Bereits übernommen.');
  fuelExpense(r,t,key);r.kurs=kurs;if(!r.team)r.team=fzRows().find(x=>tkKeyOf(x)===key)?.o.team||'';
  try{receiptSave(create?[...ab.rows,r]:ab.rows.map(x=>x.id===dest?r:x),ab.belege)}catch(err){return fail(err.message)}
  abMark();d.close();drawAbr();drawTank();toast('Verknüpft · Beleg Nr. '+r.beleg);
 };
}
function fuelExtract(text){
 const raw=String(text).normalize('NFC').replace(/\u00a0/g,' ');
 const unique=regex=>[...new Set(Array.from(raw.matchAll(regex),m=>Number(m[1].replace(',','.'))).filter(n=>Number.isFinite(n)&&n>0))];
 const volumes=unique(/(?:^|[\s:=])(\d{1,4}(?:[.,]\d{1,3})?)\s*(?:lit(?:re|er|ra)?s?|л(?:итра)?|l|λίτρα)(?=$|[\s.*×x])/gimu);
 const prices=unique(/(?:[x×*]\s*|(?:preis|price|цена|çmimi|pr[eе]t|preț)\s*[:=]?\s*|(?=\d{1,4}[.,]\d{2,4}\s*(?:EUR|€|RON|ALL|RSD)?\s*\/\s*[lл]))(\d{1,4}[.,]\d{2,4})(?!\d)/giu);
 const km=raw.match(/(?:km[- ]?stand|odometer|kilometraj|километраж)\s*[:=]?\s*(\d{1,7})/iu)?.[1]||'';
 return {litres:volumes.length===1?volumes[0]:'',unit:prices.length===1?prices[0]:'',km,time:raw.match(/\b(?:[01]\d|2[0-3]):[0-5]\d\b/)?.[0]||'',ambiguous:volumes.length>1||prices.length>1};
}
function fuelImportFields(x,text){
 const f=fuelExtract(text),norm=s=>String(s||'').replace(/[^a-z0-9]/gi,'').toUpperCase(),plates=fzRows().filter(v=>norm(v.o.kz).length>=5&&norm(text).includes(norm(v.o.kz)));
 const cards=TKPAY.filter(([k])=>['Tankpool','DKV'].includes(k)&&new RegExp('\\b'+k+'(?:24)?\\b','i').test(text));
 const v=plates.length===1?tkKeyOf(plates[0]):'',input=(k,label,val)=>'<label>'+label+'<input name="'+k+'" value="'+esc(val)+'"></label>';
 return '<label>Zahlungsart<select name="payment">'+opts(TKPAY,cards.length===1?cards[0][0]:'','Offen')+'</select></label>'+input('country','Land',x.country||'')+
 '<fieldset class="fuelImport" style="grid-column:1/-1;min-width:0"><legend>Tankbeleg</legend><p class="small">Mit Fahrzeugauswahl auch im Tankprotokoll speichern. Mengen und Zahlungsart prüfen.'+(f.ambiguous?' Mehrere Werte erkannt.':'')+'</p>'+
 '<div class="fields"><label>Fahrzeug<select name="truck">'+vehicleOptions(v)+'</select></label>'+input('litres','Liter',f.litres)+input('unit','Preis je Liter',f.unit)+input('odometer','Kilometerstand',f.km)+input('clock','Uhrzeit',f.time)+'</div><small data-fuel-note></small></fieldset>';
}
function fuelImportPreview(a,get){
 const f=a.querySelector('.fuelImport');if(!f)return;
 f.hidden=!fuelType(get('kind').value);
 const l=moneyNumber(get('litres').value),p=moneyNumber(get('unit').value),v=moneyNumber(get('value').value);
 f.querySelector('small').textContent=l>0&&p>0?('Rechenprobe · '+(l*p).toFixed(2)+' '+get('cur').value+(Math.abs(l*p-v)>.05?' · Abweichung prüfen':'')):'';
}
function fuelPlan(r,item,queue){
 const val=k=>item.get(k).value.trim(),key=val('truck'),was=fuelType(r.art);
 r.payment=val('payment');r.land=val('country');
 if(!key||!was)return;if(C.konvoi&&!canEdit('tank:'+key))throw Error('Keine Bearbeitungsrechte für dieses Tankprotokoll.');
 const vehicle=fzRows().find(x=>tkKeyOf(x)===key);
 if(!vehicle)throw Error('Fahrzeug nicht mehr verfügbar.');
 const menge=moneyNumber(val('litres')),unit=moneyNumber(val('unit')),km=moneyNumber(val('odometer'));
 if(!(menge>0)||!r.payment||val('unit')&&!(unit>0)||val('odometer')&&!(km>=0))throw Error('Bitte Liter, Preis, Kilometerstand und Zahlungsart prüfen.');
 if(unit>0&&Math.abs(menge*unit-moneyNumber(r.betrag))>.05&&!confirm('Liter × Einzelpreis weicht von der Endsumme ab. Trotzdem übernehmen?'))throw Error('Tankbetrag prüfen.');
 const matches=(S.tank[key]?.rows||[]).filter(t=>fuelMatch(r,t)&&t.was===was);
 if(matches.length>1||matches.some(t=>fuelPartner(t.id))||queue.some(q=>q.key===key&&fuelMatch(r,q.row)))throw Error('Mögliche doppelte Tankung. Bestehende Position wählen oder ohne Fahrzeug prüfen.');
 let row=matches[0];
 if(row){
  if(row.bez!==r.payment||Math.abs(moneyNumber(row.menge)-menge)>.01||!confirm('Passende Tankung gefunden. Mit '+(row.firma||'Tankstelle')+' verknüpfen?'))throw Error('Tankprotokoll und Zahlungsart prüfen.');
 }else row={id:'ab-'+r.id,datum:r.datum,firma:r.bez,land:r.land,ort:'',km:val('odometer'),was,menge:String(menge),waeh:r.cur,betrag:r.betrag,bez:r.payment,von:meTag(),unit:val('unit'),clock:val('clock')};
 fuelExpense(r,row,key);r.team=vehicle.o.team||'';
 queue.push({key,row,created:!matches.length,lab:vehicle.o.ruf||vehicle.lab,kz:vehicle.o.kz||'',ty:vehicle.t});
}
function fuelCommit(queue,remove=false){
 for(const q of queue){
  if(!q.created)continue;
  const t=S.tank[q.key]||(S.tank[q.key]={lab:q.lab,kz:q.kz,ty:q.ty,kmA:'',kmE:'',rows:[]});
  if(remove)t.rows=t.rows.filter(r=>r.id!==q.row.id);else t.rows.push(q.row);
 }
}
function fuelStats(t){
 const fills=(t.rows||[]).filter(r=>r.was==='D'||r.was==='B');
 const full=fills.filter(r=>r.full&&moneyNumber(r.km)>0);
 const intervals=[];
 for(let i=1;i<full.length;i++){
  const prev=full[i-1],next=full[i],km=num(next.km)-num(prev.km),part=fills.slice(fills.indexOf(prev)+1,fills.indexOf(next)+1);
  if(km>0&&part.every(r=>moneyNumber(r.menge)>0))intervals.push({from:prev.km,to:next.km,km,l:part.reduce((a,r)=>a+num(r.menge),0)});
 }
 const total=intervals.reduce((a,r)=>({km:a.km+r.km,l:a.l+r.l}),{km:0,l:0});
 return {intervals,average:total.km?100*total.l/total.km:null};
}
function fuelSummary(t){
 const stats=fuelStats(t);
 return '<details class="hint"><summary>Verbrauch · '+(stats.average==null?'Zwei Volltankungen erforderlich':stats.average.toFixed(2)+' l/100 km')+'</summary><p>In Fahrreihenfolge eintragen. Markiere volle Tanks mit Kilometerstand. Teilmengen dazwischen zählen mit. AdBlue bleibt außen vor.</p>'+stats.intervals.map(x=>'<p>'+esc(x.from)+' – '+esc(x.to)+' km · '+(100*x.l/x.km).toFixed(2)+' l/100 km</p>').join('')+'</details>';
}

function fuelControls(r){
 return pulseHint('Verbrauch und Abrechnung','Bei voller Tankfüllung Kilometerstand eintragen und Vollgetankt markieren. Verknüpfte Beträge hier ändern.')+'<div class="tkg"><label>Uhrzeit<input type="time" data-rf="clock" value="'+esc(r.clock||'')+'"></label><label>Preis je Liter<input inputmode="decimal" data-rf="unit" value="'+esc(r.unit||'')+'"></label></div><label><input type="checkbox" data-full '+(r.full?'checked':'')+'> Vollgetankt</label><button type="button" data-fuel-link>'+ (fuelPartner(r.id)?'Zur Position Nr. '+esc(fuelPartner(r.id).beleg):'In Abrechnung übernehmen')+'</button>';
}
function saveLinked(rows,files,queue,remove=false){
 const before=JSON.stringify(S.tank);
 try{
  fuelCommit(queue,remove);
  if(queue.length&&!saveLocal())throw Error('Speicher voll.');
  receiptSave(rows,files);
 }catch(e){if(queue.length){S.tank=JSON.parse(before);saveLocal()}throw e}
 const keys=[...new Set(queue.filter(q=>q.created).map(q=>'tank:'+q.key))];
 if(keys.length)touch(...keys);
 if(queue.length)drawTank();
}
function financeButton(){return '<button type="button" class="mini" data-finance>Finanzen · Prüfung & ZIP</button>'}
function focusCost(id){
 openPanel('auslagen',true);
 const el=[...$('abr').querySelectorAll('[data-arow]')].find(x=>x.dataset.arow===id);
 if(!el)return;
 if(!el.classList.contains('op'))el.querySelector('.abph').click();
 el.scrollIntoView({block:'center'});
}
function costFields(r){
 const label=(title,k)=>'<label>'+title+'<input data-rf="'+k+'" value="'+esc(r[k]||'')+'"></label>';
 return '<details><summary>'+esc(tkLab(r.payment,TKPAY)||'Zahlungsart & Kostenstelle')+(paidDirect(r)?' · ohne Erstattung':'')+(r.fuelId?' · Tankprotokoll':'')+'</summary>'+
 (r.fuelId?'<p>Tankdaten im Tankprotokoll ändern. '+esc([r.land,S.tank[r.vehicle]?.kz].filter(Boolean).join(' · '))+'</p><button type="button" data-unlink>Verknüpfung lösen</button>':
 '<label>Bezahlt mit<select data-rf="payment">'+opts(TKPAY,r.payment,'Offen · erstattungsfähig')+'</select></label><label>Fahrzeug<select data-rf="vehicle">'+vehicleOptions(r.vehicle)+'</select></label>'+label('Land','land'))+label('Team','team')+'</details>';
}
function lockCosts(host){
 for(const el of host.querySelectorAll('[data-arow]')){
  const r=ab.rows.find(x=>x.id===el.dataset.arow);if(!r)continue;
  if(r.fuelId){
   for(const f of el.querySelectorAll('[data-rf]'))if(['datum','bez','art','betrag','cur'].includes(f.dataset.rf))f.disabled=true;
   el.querySelector('[data-unlink]').onclick=()=>{if(confirm('Beide Einträge behalten und getrennt weiterführen?')){delete r.fuelId;abSave();drawAbr();drawTank()}};
  }else el.querySelector('[data-rf=payment]').onchange=()=>{r.payment=el.querySelector('[data-rf=payment]').value;abSave();drawAbrKeep()};
 }
}
function financeState(){
 const f=ab.finance||{},cash=[{note:'Vorschuss',cur:'EUR',amount:abTotals().vor},...(f.cash||[])],balances={},groups=new Map();
 let total=0,direct=0,missing=0;
 function add(k,v,n){const key=k+' · '+(v||'offen');groups.set(key,(groups.get(key)||0)+n)}
 for(const r of ab.rows){
  if(r.payment==='bar'&&Number.isFinite(moneyNumber(r.betrag)))cash.push({date:r.datum,note:'Nr. '+r.beleg+' '+r.bez,amount:-moneyNumber(r.betrag),cur:curOf(r)});
  const n=abEur(r);if(n==null){missing++;continue}
  total+=n;if(paidDirect(r))direct+=n;
  add('Fahrzeug',S.tank[r.vehicle]?.kz||tkParse(r.vehicle||'').v,n);add('Team',r.team&&teamById(r.team)?.name||r.team,n);add('Land',r.land?.trim().toUpperCase(),n);add('Art',r.art,n);add('Zahlung',tkLab(r.payment,TKPAY),n);
  const tours=rTours(r);if(!tours.length)add('Tour','',n);else tours.forEach(t=>add('Tour',t,n/tours.length));
 }
 for(const x of cash)balances[x.cur]=(balances[x.cur]||0)+x.amount;
 return {total,direct,missing,groups:[...groups].sort(),balances,cash,estimate:f.progress>0?total*100/f.progress:null};
}
function financeSignature(){
 const {status,stamp,when,...other}=ab.finance||{};
 const raw=JSON.stringify([AB_HEAD.filter(k=>k!=='finance').map(k=>ab[k]),ab.rows,ab.belege.map(receiptSignature),other,mfbRow()]);
 let h=0;for(let i=0;i<raw.length;i++)h=(Math.imul(31,h)+raw.charCodeAt(i))|0;
 return String(h);
}
function financeStatus(){return ab.finance?.stamp===financeSignature()?ab.finance.status||0:0}
function financeSearch(q){
 const norm=x=>String(x||'').toLocaleLowerCase().trim(),hits=[];
 const test=(r,b)=>{
  if(q.amount&&Math.abs(moneyNumber(r?.betrag)-moneyNumber(q.amount))>=.005||q.amount&&!Number.isFinite(moneyNumber(r?.betrag)*moneyNumber(q.amount)))return;
  if(q.country&&!norm(r?.land).includes(norm(q.country))||q.date&&r?.datum!==q.date)return;
  if(!norm([r?.bez,r?.info,r?.art,r?.beleg,b?.name,b?.search,JSON.stringify(b?.hints)].join(' ')).includes(norm(q.query)))return;
  hits.push({r,b});
 };
 for(const r of ab.rows){const files=ab.belege.filter(b=>b.pos===r.id);if(!files.length)test(r);else files.forEach(b=>test(r,b))}
 ab.belege.filter(b=>!ab.rows.some(r=>r.id===b.pos)).forEach(b=>test(null,b));
 return hits;
}
function financeSteps(){return ['Entwurf','Zur Prüfung','Freigegeben','Abgerechnet']}
async function financeZip(){
 await receiptCheck('ZIP');validateBill();
 const token=()=>JSON.stringify([receiptScope(),financeSignature(),ab.finance,S.tank]),before=token();
 await needLib('zip');const zip=new JSZip(),index=[];
 for(const [i,b] of bOrder().entries()){
  const o=await bGet(b.id);if(!await deviceBytesOK(b,o))throw Error('Beleg fehlt oder ist beschädigt · '+b.name);
  const path='Belege/'+(i+1)+'-'+String(b.name||'Beleg').replace(/[^\p{L}\d._-]/gu,'_').slice(-110);
  zip.file(path,new Uint8Array(o.data));index.push({path,position:b.pos,original:b.name});
 }
 zip.file('Erstattung.pdf',await abPdf(true));zip.file('Erstattung.xlsx',new Uint8Array(await (await abXlsx(true)).arrayBuffer()));
 const state=financeState(),status=financeSteps()[financeStatus()];
 zip.file('Pruefprotokoll.txt',['Roadbook · '+new Date().toISOString(),status,'Kosten '+eurf(state.total),'Direkt bezahlt '+eurf(state.direct),'Auszahlung '+eurf(abTotals().aus),...receiptAudit().map(p=>p.message),'','Alle Positionen mit Zahlungsart, Kostenstellen und Kasse',JSON.stringify({status,state,planung:ab.finance,positionen:ab.rows,tankungen:ab.rows.filter(r=>r.fuelId).map(r=>fuelLookup(r.fuelId).row),belege:index},null,2)].join('\n'));
 if(before!==token())throw Error('Daten geändert. Bitte erneut erstellen.');
 return zip.generateAsync({type:'blob',compression:'DEFLATE'});
}
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-finance]')||C.konvoi&&C.role==='helfer')return;
 const d=financeDialog('Finanzen','<nav style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0">'+['Kosten','Kasse','Suche','Abschluss'].map((l,i)=>'<button data-tab="'+i+'">'+l+'</button>').join('')+'</nav><section></section>');
 d.style.cssText='margin:auto;width:min(94vw,640px);padding:16px;border:none;border-radius:16px;max-height:88dvh;overflow:auto;overflow-wrap:anywhere';
 const box=d.querySelector('section'),msg=d.querySelector('[role=status]'),scope=receiptScope();
 const lines=list=>list.map(([k,v])=>'<p style="display:flex;justify-content:space-between;gap:8px;margin:7px 0"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></p>').join('');
 const input=(key,title,val='',attr='')=>'<label>'+title+'<input style="width:100%" name="'+key+'" value="'+esc(val)+'" '+attr+'></label>';
 function show(tab){
  if(scope!==receiptScope())return d.close();
  box.replaceChildren();msg.textContent='';
  d.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tab===tab)));
  const f=ab.finance||{},s=financeState(),start=JSON.stringify(f),sig=financeSignature(),st=financeStatus();
  function save(changes){
   if(scope!==receiptScope()||start!==JSON.stringify(ab.finance||{})||sig!==financeSignature())return msg.textContent='Daten geändert. Ansicht erneut öffnen.';
   ab.finance={...f,...changes,status:changes.status||0,when:new Date().toISOString()};
   ab.finance.stamp=financeSignature();
   if(!abStore()){ab.finance=f;return msg.textContent='Speicher voll.'}
   abMark();show(tab);msg.textContent='Gespeichert';
  }
  if(tab===0){
   box.innerHTML=(s.missing?'<p>'+s.missing+' unvollständige Beträge fehlen in der Summe.</p>':'')+lines([['Kosten gesamt',eurf(s.total)],['Davon direkt bezahlt',eurf(s.direct)],['Auszahlung nach Vorschuss und Beiträgen',eurf(abTotals().aus)],...(f.budget?[['Restbudget',eurf(f.budget-s.total)]]:[]),...(s.estimate!=null?[['Hochrechnung',eurf(s.estimate)],...(f.budget?[['Voraussichtlicher Rest',eurf(f.budget-s.estimate)]]:[])]:[])])+
   '<form>'+input('budget','Budget in EUR',f.budget||'','inputmode="decimal"')+input('progress','Reisefortschritt in %',f.progress||'','inputmode="decimal"')+'<p>Schätzung bei gleichbleibenden Kosten je Reiseabschnitt. Leere Felder deaktivieren die Planung.</p><button>Speichern</button></form><hr><h3>Kosten aufteilen</h3><select>'+['Fahrzeug','Team','Tour','Land','Art','Zahlung'].map(k=>'<option>'+k+'</option>').join('')+'</select><div data-groups></div>';
   const sel=box.querySelector('select');sel.onchange=()=>box.querySelector('[data-groups]').innerHTML=lines(s.groups.filter(([k])=>k.startsWith(sel.value+' · ')).map(([k,v])=>[k.slice(sel.value.length+3),eurf(v)]));sel.onchange();
   box.querySelector('form').onsubmit=e=>{e.preventDefault();const n=k=>moneyNumber(e.target.elements[k].value||0),budget=n('budget'),progress=n('progress');if(!(budget>=0&&progress>=0&&progress<=100))return msg.textContent='Budget und Prozentwert (0–100) prüfen.';save({budget,progress})};
  }
  if(tab===1){
   box.innerHTML=lines(Object.entries(s.balances).map(([k,v])=>['Bestand '+k,v.toFixed(2)]))+'<p>Vorschuss und Ausgaben aus der Barkasse erscheinen automatisch. Geldwechsel mit zwei Gegenbuchungen erfassen.</p><form>'+input('date','Datum',entryDate(),'type="date" required')+input('note','Buchungstext','','required')+input('amount','Einzahlung (+) oder Entnahme (−)','','required inputmode="decimal"')+'<select name="cur">'+opts(ABR_CUR,'EUR')+'</select><button>Buchen</button></form>'+s.cash.map(x=>lines([[(x.date||'')+' '+x.note,x.amount.toFixed(2)+' '+x.cur]])+(x.manual?'<button data-remove="'+esc(x.manual)+'">Buchung löschen</button>':'')).join('');
   box.querySelector('form').onsubmit=e=>{e.preventDefault();const x=Object.fromEntries(new FormData(e.target));x.amount=moneyNumber(x.amount);if(!x.amount||!x.note.trim())return msg.textContent='Betrag und Text prüfen.';save({cash:[...(f.cash||[]),{...x,manual:rid()}]})};
   box.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{if(confirm('Buchung löschen?'))save({cash:f.cash.filter(x=>x.manual!==b.dataset.remove)})});
  }
  if(tab===2){
   box.innerHTML='<form>'+input('query','Händler, Nummer, Datei oder erkannter Text')+input('country','Land')+input('date','Datum','','type="date"')+input('amount','Originalbetrag','','inputmode="decimal"')+'</form><div></div>';
   const form=box.querySelector('form'),out=box.querySelector('div');
   form.onsubmit=e=>e.preventDefault();form.oninput=()=>{
    const hits=financeSearch(Object.fromEntries(new FormData(form)));
    out.textContent=hits.length+' Treffer';
    for(const {r,b} of hits){
     const p=document.createElement('p');out.append(p);
     function button(title,fn){const el=document.createElement('button');el.textContent=title;el.onclick=()=>{d.close();if(scope===receiptScope())fn()};p.append(el)}
     if(r)button(['Nr. '+r.beleg,r.bez,r.datum,r.betrag,curOf(r)].join(' '),()=>focusCost(r.id));
     if(b)button(b.name,()=>showSavedReceipt(b.id));
    }
   };form.oninput();
  }
  if(tab===3){
   const issues=receiptAudit(),bad=billError()||(!fuelConsistent()?'Tankverknüpfungen prüfen.':'');
   box.innerHTML='<h3>'+financeSteps()[st]+'</h3><p>Änderungen setzen den Bearbeitungsstand auf Entwurf zurück. Die Freigabe ist ein interner Vermerk.</p><p>'+esc(bad)+'</p>'+issues.map(x=>'<p>'+esc(x.message)+'</p>').join('')+(st<3?'<button data-next>'+financeSteps()[st+1]+'</button>':'')+(st?'<button data-reset>Zurück zum Entwurf</button>':'')+'<hr><p>ZIP mit Erstattung als Excel und PDF, allen gespeicherten Belegen und Prüfprotokoll einschließlich direkter Zahlungen.</p><button data-zip>ZIP erstellen</button>';
   if(st<3)box.querySelector('[data-next]').onclick=()=>{if(bad||!ab.rows.length)return msg.textContent=bad||'Keine Positionen.';if(st&&issues.length&&!confirm('Trotz Prüfhinweisen fortfahren?'))return;save({status:st+1})};
   if(st)box.querySelector('[data-reset]').onclick=()=>save({status:0});
   const b=box.querySelector('[data-zip]');b.onclick=async()=>{b.disabled=true;msg.textContent='Archiv wird erstellt …';try{const blob=await financeZip();if(d.open&&scope===receiptScope())msg.innerHTML=await saveBlob(blob,'Roadbook-Abrechnung.zip')}catch(err){msg.textContent=err.message}finally{b.disabled=false}};
  }
 }
 d.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>show(+b.dataset.tab));show(0);
});
var distPick,distFocus;
// Distribution plans reserve stock in route order. Only saved handovers change inventory.
function distCats(){return AG.flatMap(([a,age])=>SX.map(([s,label])=>[s+a,label+' · '+age]))}
function distPlaces(){return [...(S.centres||[])].sort((a,b)=>a.order-b.order)}
function distMap(fn){return Object.fromEntries(distCats().map(([k])=>[k,fn(k)]))}
function distPlan(){
 const all=loadedByCat(),left=distMap(k=>num(all[k])-S.abgaben.reduce((n,a)=>n+num(a.pk?.[k]),0)),stock={...left},slots=[];
 for(const x of lkwList()){
  const truck=lkwKey(x);
  for(let p=1;p<=PL;p++){
   const st=palStats(truck,p);if(!st.tot)continue;
   const free=distMap(k=>Math.max(0,num(st.ld[k])-num(st.u[k])));
   slots.push({truck,p,free,label:(x.o.ruf||x.lab)+' · Platz '+p+(S.paletten[truck][p].nr?' · '+S.paletten[truck][p].nr:''),jobs:[]});
  }
 }
 const stops=distPlaces().map(c=>{
  const drops=S.abgaben.filter(a=>a.centre===c.id&&sumObj(a.pk)>0);
  const actual=distMap(k=>drops.reduce((n,a)=>n+num(a.pk[k]),0));
  const need=distMap(k=>Math.max(0,num(c.pk[k])-actual[k]));
  const offer=distMap(k=>Math.min(Math.max(0,left[k]),need[k]));
  for(const k in left)left[k]-=need[k];
  const pending={...offer},picks=[];
  while(sumObj(pending)){
   const score=s=>sumObj(distMap(k=>Math.min(s.free[k],pending[k])));
   const best=slots.filter(score).sort((a,b)=>score(b)-score(a))[0];if(!best)break;
   const pk=distMap(k=>Math.min(best.free[k],pending[k]));
   for(const k in pk){best.free[k]-=pk[k];pending[k]-=pk[k]}
   best.jobs.push({c,pk});picks.push({...best,pk});
  }
  return {c,drops,actual,need,offer,picks,pending};
 });
 return {stock,left,stops,slots};
}
function distButton(){
 const plan=distPlaces();
 return '<button type="button" class="dcard" data-distribute style="width:100%;text-align:left;padding:14px"><b>Verteilung & Einrichtungen ›</b><br><small>'+plan.length+' Ziele · Soll / Ist · Ladefolge · QR</small></button>';
}
function distPlaceSelect(){
 return '<label>Einrichtung<select id="distPlace">'+opts(distPlaces().map(c=>[c.id,c.name+' · '+c.order]),PAB.centre||'','Freie Abgabe')+'</select></label>';
}
document.addEventListener('change',e=>{
 if(e.target.id!=='distPlace')return;
 PAB.centre=e.target.value;const c=distPlaces().find(x=>x.id===PAB.centre);
 if(c)$('pabort').value=PAB.ort=c.name;
});
function distProofKey(a){return JSON.stringify([a.id,a.datum,a.ort,a.centre,a.lkw,a.platz,a.tour,distMap(k=>num(a.pk[k]))])}
function distProof(a){return a.proof?.key===distProofKey(a)?a.proof:null}
function distLink(kind,id){
 const u=new URL(location.href);u.search='';u.hash='wpk-'+kind+'-'+id;return u.href;
}
function distSlotId(s){
 const item=S.paletten[s.truck][s.p];
 let h=0;for(const c of JSON.stringify([C.konvoi?.id||S.date,s.truck,s.p,item.nr,distMap(k=>num(item.pk[k]))]))h=(31*h+c.charCodeAt(0))|0;
 return s.truck+'-'+s.p+'-'+(h>>>0).toString(36);
}
function distQR(title,url){
 const d=financeDialog('QR-Code','<div style="text-align:center"><h3>'+esc(title)+'</h3>'+qrLater(url,224)+'<p>Mit der Handykamera öffnen. Auf dem Gerät muss dieselbe Mappe geladen sein.</p><a href="'+esc(url)+'">Link öffnen</a></div>');
 d.querySelector('a').onclick=()=>d.close();
 const save=document.createElement('button');save.textContent='QR-Code als Bild speichern';d.querySelector('div').append(save);
 save.onclick=async()=>{
  try{
   await needLib('qr');const m=RBQR(url),cv=document.createElement('canvas'),size=(m.length+8)*12;
   cv.width=size;cv.height=size+70;const g=cv.getContext('2d');g.fillStyle='white';g.fillRect(0,0,size,size+70);g.fillStyle='black';
   m.forEach((row,y)=>row.forEach((v,x)=>{if(v)g.fillRect((x+4)*12,(y+4)*12,12,12)}));
   g.font='bold 28px Arial';g.textAlign='center';g.fillText(title,size/2,size+28,size-42);
   d.querySelector('[role=status]').innerHTML=await saveBlob(await new Promise(resolve=>cv.toBlob(resolve)),'Roadbook-QR.png');
  }catch(err){d.querySelector('[role=status]').textContent=err.message}
 };
}
async function distPdf(a){
 const proof=distProof(a);if(!proof)throw Error('Empfang erneut bestätigen.');
 await needLib('pdf');
 const cv=document.createElement('canvas');cv.width=1240;cv.height=1754;
 const g=cv.getContext('2d');g.fillStyle='white';g.fillRect(0,0,1240,1754);
 function line(t,x,y,size=32,w=1050,bold=false){g.font=(bold?'bold ':'')+size+'px Arial';g.fillStyle='#153348';g.fillText(String(t),x,y,w)}
 line('WPK   /   ÜBERGABEPROTOKOLL',90,110,28);line(a.ort,90,205,54,1050,true);
 line([dde(a.datum),a.tour,a.lkw,a.platz?'Platz '+a.platz:''].filter(Boolean).join('   ·   '),90,272);
 line('Kategorie',90,370,32,820,true);line('Stück',980,370,32,165,true);
 distCats().forEach(([k,label],i)=>{const y=435+i*66;g.fillStyle='#edf3f7';g.fillRect(80,y-42,1080,59);line(label,96,y);line(num(a.pk[k]),980,y,32,165)});
 line('Übergeben',90,1070,38,800,true);line(sumObj(a.pk),980,1070,38,165,true);
 line('Empfang bestätigt durch '+proof.name,90,1180);line(new Date(proof.time).toLocaleString('de-DE'),90,1230,26);
 if(proof.sign){const img=new Image();img.src=proof.sign;await img.decode();g.drawImage(img,90,1270,810,270)}
 else line('Digital bestätigt ohne Unterschrift',90,1350,26);
 line('Vorgang '+a.id,90,1650,22);
 const doc=await PDFLib.PDFDocument.create(),pic=await doc.embedPng(cv.toDataURL('image/png'));
 doc.addPage([595,842]).drawImage(pic,{x:0,y:0,width:595,height:842});
 return new Blob([await doc.save()],{type:'application/pdf'});
}
function distConfirm(a){
 const key=distProofKey(a);
 const d=financeDialog('Empfang bestätigen','<p>'+esc(a.ort)+' · '+esc(dde(a.datum))+' · '+sumObj(a.pk)+' Päckchen</p>'+distCats().filter(([k])=>a.pk[k]).map(([k,l])=>esc(l)+' · '+num(a.pk[k])).join('<br>')+
 '<form><label>Empfangen von<input maxlength="95" required></label><p>Unterschrift optional · wird mit der Abgabe gespeichert und abgeglichen.</p><canvas width="600" height="200" style="width:100%;touch-action:none;background:white;border:1px solid #789"></canvas><button type="button" data-clear>Neu zeichnen</button> <button class="primary">Empfang bestätigen</button></form>');
 const cv=d.querySelector('canvas'),g=cv.getContext('2d');let drawn=false;
 function xy(e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*200/r.height]}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...xy(e))};
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)){g.lineWidth=3;g.lineTo(...xy(e));g.stroke();drawn=true}};
 d.querySelector('[data-clear]').onclick=()=>{g.clearRect(0,0,600,200);drawn=false};
 d.querySelector('form').onsubmit=e=>{
  e.preventDefault();const name=d.querySelector('input').value.trim();if(!name)return;
  if(!S.abgaben.includes(a)||distProofKey(a)!==key)return toast('Abgabe geändert. Erneut öffnen.');
  const old=a.proof;a.proof={key,time:Date.now(),name,sign:drawn?cv.toDataURL('image/png'):''};
  if(!saveLocal()){a.proof=old;d.querySelector('[role=status]').textContent='Speicher voll.';return}
  touch('abgabe:'+a.id);d.close();distOpen(a.centre);
 };
}
function distEdit(c){
 const old=JSON.stringify(S.centres||[]),scope=C.konvoi;
 const input=(key,label,val,attr='')=>'<label style="display:block;margin:8px 0">'+esc(label)+'<input style="width:100%" name="'+key+'" value="'+esc(val??'')+'" '+attr+'></label>';
 const number='type="number" min="0" max="999999" step="1"';
 const d=financeDialog(c?'Einrichtung bearbeiten':'Neue Einrichtung','<form>'+input('title','Name',c?.name,'required maxlength="100"')+input('address','Anschrift',c?.address)+input('contact','Kontakt',c?.contact)+input('day','Geplante Übergabe',c?.day,'type="date"')+input('geo','Koordinaten · Breite, Länge',c?.geo)+pulseHint('Reisekarte und Termin','Beispiel 41.3275, 19.8187. Mit Datum erscheint die Übergabe im Tagescockpit.')+input('order','Reihenfolge der Abgabe',c?.order??distPlaces().length+1,number+' required')+input('last','Vorjahr · Stück',c?.last,number)+
 '<h3>Geplanter Bedarf</h3>'+distCats().map(([k,l])=>input(k,l,c?.pk[k]||'',number)).join('')+'<button class="primary">Speichern</button></form>');
 d.querySelector('form').onsubmit=e=>{
  e.preventDefault();const x=Object.fromEntries(new FormData(e.target)),name=x.title.trim();
  if(!name||!canEdit('bestand')||scope!==C.konvoi||old!==JSON.stringify(S.centres||[]))return d.querySelector('[role=status]').textContent='Name oder Datenstand prüfen.';
  if(x.geo.trim()&&!parseCoord(x.geo))return d.querySelector('[role=status]').textContent='Koordinaten prüfen.';const item={id:c?.id||rid(),name,day:x.day,geo:x.geo,address:x.address,contact:x.contact,last:x.last,order:+x.order,pk:distMap(k=>+x[k])};
  const list=distPlaces();if(c)list[list.findIndex(x=>x.id===c.id)]=item;else list.push(item);
  if(!distStore(list))return;d.close();distOpen(item.id);
 };
}
function distStore(list){
 const prev=S.centres;S.centres=list;if(!saveLocal()){S.centres=prev;toast('Speicher voll.');return false}
 pulseKeep('bestand',{centres:prev||[]},{centres:list});touch('bestand');tilesRefresh();return true;
}
function distOpen(id='',slotId=''){
 const plan=distPlan(),edit=canEdit('bestand'),scope=C.konvoi,actions=[],snapshot=JSON.stringify([S.centres,S.paletten,S.abgaben,S.bestand]);
 const button=(label,fn)=>'<button type="button" style="margin:3px;padding:9px" data-dist="'+(actions.push(fn)-1)+'">'+esc(label)+'</button>';
 const table=(cols,values)=>'<table style="width:100%;text-align:right;font-size:14px"><thead><tr><th style="text-align:left">Gruppe</th>'+cols.map(l=>'<th>'+l+'</th>').join('')+'</tr></thead><tbody>'+distCats().map(([k,l])=>[l,values(k)]).filter(([,v])=>v.some(Boolean)).map(([l,v])=>'<tr><td style="text-align:left">'+esc(l)+'</td>'+v.map(n=>'<td style="'+(n<0?'color:#a12727;font-weight:bold':'')+'">'+n+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const stop=plan.stops.find(x=>x.c.id===id),slot=plan.slots.find(x=>distSlotId(x)===slotId);
 let html='',title='Verteilung';
 const back=()=>button('Alle Ziele',()=>distOpen());
 function record(a){
  const proof=distProof(a);
  return '<hr><b>'+esc([dde(a.datum),a.tour,a.lkw,a.platz?'Platz '+a.platz:''].filter(Boolean).join(' · '))+' · '+sumObj(a.pk)+' Stück</b><p>'+esc(proof?'Bestätigt · '+proof.name:a.proof?'Nach Änderung erneut bestätigen':'Empfang offen')+'</p>'+
  button('Fotos ('+(a.fotos||[]).length+') & Abgabe',()=>distFocus(a))+((a.fotos||[]).length<8?button('+ Foto',()=>distFocus(a,true)):'')+
  (proof?button('Protokoll als PDF',async()=>{const blob=await distPdf(a);if(scope===C.konvoi)await saveBlob(blob,'Uebergabe-'+a.id+'.pdf')}):button('Empfang bestätigen',()=>distConfirm(a)));
 }
 if(stop){
  const {c,actual,need,offer,picks,pending,drops}=stop;title=c.name;html=back()+button('QR-Code',()=>distQR(c.name,distLink('ziel',c.id)))+
  (edit?button('Bearbeiten',()=>distEdit(c))+(!S.abgaben.some(a=>a.centre===c.id)?button('Löschen',()=>{if(confirm('Einrichtung löschen?')&&distStore(distPlaces().filter(x=>x!==c)))distOpen()}):''):'')+
  '<p>'+esc([c.address,c.contact,c.last!==''?'Vorjahr '+c.last:''].filter(Boolean).join(' · '))+'</p><h3>Soll '+sumObj(c.pk)+' · Ist '+sumObj(actual)+'</h3>'+
  table(['Soll','Ist','±','Vorschlag'],k=>[c.pk[k],actual[k],actual[k]-c.pk[k],offer[k]])+
  '<h3>Abgabe vorbereiten</h3><p>Offen '+sumObj(need)+' · Fehlbestand '+(sumObj(need)-sumObj(offer))+' · ohne Stellplatz '+sumObj(pending)+'</p>'+
  picks.map(p=>button(p.label+' · '+sumObj(p.pk)+' Stück',()=>distPick(p,c))).join('')+
  '<h3>Übergaben</h3>'+drops.map(record).join('');
  const free=S.abgaben.filter(a=>!distPlaces().some(z=>z.id===a.centre)&&sumObj(a.pk));
  if(free.length&&edit)html+='<details><summary>Bestehende Abgabe zuordnen</summary>'+free.map(a=>button([a.ort,dde(a.datum),sumObj(a.pk)].join(' · '),()=>{if(confirm('Dieser Einrichtung zuordnen? Eine Bestätigung wird dadurch ungültig.')){a.centre=c.id;a.tour=a.tour||S.tour||'';delete a.proof;touch('abgabe:'+a.id);distOpen(c.id)}})).join('')+'</details>';
 }else{
  const shortage=Object.values(plan.left).reduce((n,v)=>n+Math.max(0,-v),0);
  html=(edit?button('+ Einrichtung',()=>distEdit()):'')+'<p>Verteilung nach Reihenfolge und Kategorie. Erst gespeicherte Abgaben ändern den Bestand.</p><details '+(shortage?'open':'')+'><summary>Prognose · '+shortage+' fehlen · '+Object.values(plan.left).reduce((n,v)=>n+Math.max(0,v),0)+' übrig</summary>'+table(['An Bord','Bedarf','Rest'],k=>[plan.stock[k],plan.stock[k]-plan.left[k],plan.left[k]])+'</details><h3>Ziele · Ist / Soll</h3>'+
  plan.stops.map(x=>button(x.c.order+'. '+x.c.name+' · '+sumObj(x.actual)+' / '+sumObj(x.c.pk)+(sumObj(x.need)>sumObj(x.offer)?' · Engpass':''),()=>distOpen(x.c.id))).join('')+
  '<details '+(slot?'open':'')+'><summary>Ladefolge & Paletten-QR</summary><p>Bei Heckentladung zuerst die zuletzt benötigten Paletten laden. Mischpaletten müssen ab ihrem ersten Ziel erreichbar sein. Stellplätze bleiben unverändert.</p>'+
  [...plan.slots].filter(p=>!slot||p===slot).sort((a,b)=>a.truck.localeCompare(b.truck)||(b.jobs[0]?.c.order??Infinity)-(a.jobs[0]?.c.order??Infinity)).map(p=>'<hr><b>'+esc(p.label)+'</b><p>'+esc(p.jobs.map(j=>j.c.name+' · '+sumObj(j.pk)).join(', ')||'Kein offener Bedarf zugeteilt')+'</p>'+button('QR-Code',()=>distQR(p.label,distLink('platz',distSlotId(p))))+button('Stellplatz öffnen',()=>distPick(p,null))+p.jobs.map(j=>button(j.c.name,()=>distPick({...p,pk:j.pk},j.c))).join('')).join('')+'</details>';
  if(slot)html+=back();
  const free=S.abgaben.filter(a=>!distPlaces().some(z=>z.id===a.centre)&&sumObj(a.pk));
  if(free.length)html+='<details><summary>Freie Übergaben ('+free.length+')</summary>'+free.map(a=>'<h4>'+esc(a.ort)+'</h4>'+record(a)).join('')+'</details>';
 }
 const d=financeDialog(title,html);
 d.onclick=async e=>{
  const b=e.target.closest('[data-dist]');if(!b)return;
  if(scope!==C.konvoi||snapshot!==JSON.stringify([S.centres,S.paletten,S.abgaben,S.bestand])){d.close();return toast('Daten geändert. Verteilung erneut öffnen.')}
  d.close();try{await actions[+b.dataset.dist]()}catch(err){toast(err.message)}
 };
}
document.addEventListener('click',e=>{if(e.target.closest('[data-distribute]'))distOpen()});
function distRoute(){
 const m=location.hash.match(/^#wpk-(ziel|platz)-([a-z0-9-]+)$/);if(!m)return;
 history.replaceState(history.state,'','#paeckchen');setTab('paeckchen');
 const plan=distPlan();
 if(m[1]==='ziel'&&plan.stops.some(x=>x.c.id===m[2]))distOpen(m[2]);
 else if(m[1]==='platz'&&plan.slots.some(p=>distSlotId(p)===m[2]))distOpen('',m[2]);
 else toast('QR-Code passt nicht zum aktuellen Datenstand.');
}
window.addEventListener('hashchange',distRoute);
function reviewData(){
 const st=brStats(),fin=financeState(),drops=S.abgaben.filter(a=>sumObj(a.pk)>0);
 const count=new Set(drops.map(a=>a.centre||String(a.ort||'').trim().toLowerCase()).filter(Boolean)).size;
 const warnings=[],check=(n,t)=>{if(n)warnings.push(n+' · '+t)};
 check(S.abgaben.length-drops.length,'Abgaben im Entwurf');
 check(drops.filter(a=>!a.ort||!a.datum).length,'Übergaben ohne Ort oder Datum');
 check(drops.filter(a=>!distProof(a)).length,'Empfang offen oder geändert');
 check(drops.filter(a=>!a.fotos?.length).length,'Übergaben ohne Fotos');
 check(distPlan().stops.filter(x=>sumObj(x.need)).length,'Einrichtungen mit offenem Bedarf');
 check(receiptAudit().length,'Hinweise zur Abrechnung');
 check(fin.missing,'Positionen ohne gültigen Eurobetrag');
 if(!fuelConsistent())warnings.push('Tankverknüpfungen prüfen');
 if(!st.km)warnings.push('Streckenkilometer fehlen');
 if(!drops.length)warnings.push('Noch keine bestätigten Mengen erfasst');
 if(brDone()<7)warnings.push('Bericht · '+brDone()+' von 7 Abschnitten ausgefüllt');
 const unit=n=>n>0&&!fin.missing&&ab.rows.length?eurf(fin.total/n):'–';
 return {st,count,warnings,total:fin.total,details:[['Verteilte Päckchen',st.ab],['Erreichte Einrichtungen / Orte',count],['Strecke laut Planung',Math.round(st.km)+' km'],['Fahrzeuge',st.fz],['Kraftstoff',st.lit.toFixed(1)+' l'],['Erfasste Kosten',eurf(fin.total)],['Je Päckchen',unit(st.ab)],['Je Kilometer',unit(st.km)],['Je Einrichtung / Ort',unit(count)]]};
}
function reviewYears(data){
 const rows=[[String(data.st.von||entryDate()).slice(0,4)+' · aktuell',data.st.ab,Math.round(data.st.km),data.st.fz,data.st.lit.toFixed(1),eurf(data.total)]];
 for(const a of jaCache()){
  if(a.reg!==regionOf()&&regionOf())continue;
  const f=a.fz||{};
  rows.push([[a.y,a.tour].filter(Boolean).join(' · '),a.distributed??a.pk?.total??'–',Math.round(num(a.km?.h)+num(a.km?.r)),num(f.pkw)+num(f.lkw)+num(f.bus),a.fuelLitres??'–',a.abr?.sum==null?'–':eurf(a.abr.sum)]);
 }
 return '<p>Aktuelle Mappe und lokale Archivstände der Region. Fehlende Werte bleiben offen.</p><div style="overflow:auto"><table style="white-space:nowrap;text-align:right" cellpadding="6"><thead><tr>'+['Jahr / Tour','Päckchen','km','Fahrzeuge','Liter','Kosten'].map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function reviewMap(host){
 const marks=[],paths=[],colors=['#135889','#a5450d','#06775b'];let missing=0;
 function add(o,type,label){
  if(o?.lat==null||o.lon==null||!Number.isFinite(+o.lat)||!Number.isFinite(+o.lon)){if(label)missing++;return}
  marks.push({lat:+o.lat,lon:+o.lon,type,label:label||'Halt'});
 }
 for(const trip of [S,...(rueckOn()?[S.rueck]:[])]){
  const stops=[trip.start,...(trip.vias||[]),trip.ziel].filter(Boolean);
  stops.forEach(o=>add(o,0,o.name));
  const line=trip.route?.pts||[];if(line.length)paths.push(sampled(line,900));
 }
 uList().forEach(u=>add(u,1,u.name||u.addr));
 for(const c of distPlaces()){
  const xy=parseCoord(c.geo||'')||parseCoord(c.address||'');
  add(xy?{lat:xy[0],lon:xy[1]}:null,2,c.name+' · '+S.abgaben.filter(a=>a.centre===c.id).reduce((n,a)=>n+sumObj(a.pk),0)+' Stück');
 }
 const points=paths.flat().concat(marks.map(m=>[m.lat,m.lon]));
 host.innerHTML='<p>Geplante Route · Unterkünfte · Einrichtungen<br>'+missing+' ohne Koordinaten. Die Karte funktioniert offline.</p>';
 if(!points.length)return;
 const xs=points.map(p=>+p[1]),ys=points.map(p=>+p[0]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,cos=Math.cos(cy*Math.PI/180);
 const scale=Math.min(560/Math.max(.01,(Math.max(...xs)-Math.min(...xs))*cos),350/Math.max(.01,Math.max(...ys)-Math.min(...ys)));
 const xy=(lat,lon)=>[320+(lon-cx)*scale*cos,215-(lat-cy)*scale];
 const svg='<svg viewBox="0 0 640 430" style="display:block;width:100%;background:#edf4f6" aria-label="Routenübersicht">'+paths.map(line=>'<polyline fill="none" stroke="#7193ac" stroke-width="4" points="'+line.map(p=>xy(...p).join(',')).join(' ')+'"/>').join('')+marks.map((m,i)=>'<g data-pin="'+i+'" transform="translate('+xy(m.lat,m.lon).join(' ')+')" style="cursor:pointer"><circle r="16" stroke="white" fill="'+colors[m.type]+'"/><text text-anchor="middle" y="6" fill="white" font-size="17">'+(i+1)+'</text></g>').join('')+'</svg>';
 host.insertAdjacentHTML('beforeend',svg+'<p data-info></p><div class="rbQuick">'+marks.map((m,i)=>'<button data-pin="'+i+'">'+(i+1)+' · '+esc(m.label)+'</button>').join('')+'</div>');
 host.onclick=e=>{
  const btn=e.target.closest('[data-pin]');if(!btn)return;
  const i=+btn.dataset.pin,m=marks[i];host.querySelector('[data-info]').textContent=['Strecke','Unterkunft','Einrichtung'][m.type]+' · '+m.label+' · '+m.lat.toFixed(4)+', '+m.lon.toFixed(4);
  host.querySelectorAll('circle').forEach((el,j)=>{el.setAttribute('stroke',j===i?'#ffbf00':'white');el.setAttribute('stroke-width',j===i?6:2)});
 };
}
function reviewPhotos(){return S.abgaben.flatMap(a=>(a.fotos||[]).filter(f=>!f.nopdf).map(f=>({a,f})))}
function reviewText(kind,data){
 const headline=['Interner Überblick','Öffentlicher Rückblick','Danke für Ihre Unterstützung'][kind];
 const lines=data.details.slice(0,kind===0?9:kind===1?4:2);
 if(kind===2)lines.push(['Gemeinsam haben wir diese Übergaben ermöglicht.','']);
 return {headline,lines,notes:kind===0?data.warnings:[]};
}
async function reviewPdf(kind,chosen){
 if(![0,1,2].includes(kind)||!canEdit('bericht'))throw Error('Kein Zugriff.');
 const scope=receiptScope(),data=reviewData(),text=reviewText(kind,data);
 await needLib('pdf');const doc=await PDFLib.PDFDocument.create();
 const cv=document.createElement('canvas');cv.width=1240;cv.height=1754;
 const g=cv.getContext('2d');
 function line(t,x,y,size=32,w=1050,bold=false,color='#12384b'){
  g.font=(bold?'bold ':'')+size+'px Arial';g.fillStyle=color;g.fillText(String(t),x,y,w);
 }
 function page(title){
  g.fillStyle='white';g.fillRect(0,0,1240,1754);g.fillStyle='#0c4657';g.fillRect(0,0,1240,290);
  line('WEIHNACHTSPÄCKCHENKONVOI   /   '+String(data.st.von||entryDate()).slice(0,4),88,98,27,1050,true,'#bbefdc');
  line(title,88,209,59,1060,true,'white');
  line('WPK    /    '+text.headline,88,1675,24);line(doc.getPageCount()+1,1110,1675,24);
 }
 async function finish(){const img=await doc.embedJpg(cv.toDataURL('image/jpeg',.92));doc.addPage([595,842]).drawImage(img,{x:0,y:0,width:595,height:842})}
 page(text.headline);
 text.lines.forEach(([k,v],i)=>{const y=435+i*91;line(k,90,y,35,680);line(v,800,y,40,355,true,'#006453')});
 if(text.notes.length){line('Vor Abschluss prüfen',90,1270,30,1030,true);text.notes.slice(0,8).forEach((t,i)=>line(t,90,1320+i*39,26))}
 await finish();
 for(let i=0;i<chosen.length;i++){
  const {a,f}=chosen[i];
  if(i%2===0)page('Einblicke in die Übergaben');
  if(f.nopdf||!S.abgaben.includes(a)||!a.fotos.includes(f))throw Error('Fotoauswahl geändert.');
  const bytes=await fotoBytes(f);if(!bytes)throw Error('Ausgewähltes Foto fehlt auf diesem Gerät.');
  const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/jpeg'})),scale=Math.min(1050/bitmap.width,535/bitmap.height),y=345+(i%2)*650;
  g.drawImage(bitmap,(1240-bitmap.width*scale)/2,y,bitmap.width*scale,bitmap.height*scale);bitmap.close();
  line(kind===0?[a.ort,dde(a.datum)].join(' · '):'Übergabe '+(i+1),95,y+581,28);
  if(i%2||i===chosen.length-1)await finish();
 }
 if(scope!==receiptScope()||!canEdit('bericht'))throw Error('Mappe gewechselt.');
 return new Blob([await doc.save()],{type:'application/pdf'});
}
function reviewOpen(){
 if(!canEdit('bericht'))return;
 const data=reviewData(),scope=receiptScope(),photos=reviewPhotos();
 const d=financeDialog('Jahresabschluss','<div class="rbQuick">'+['Kennzahlen','Karte','Jahre','PDF'].map((l,i)=>'<button data-view-tab="'+i+'">'+l+'</button>').join('')+'</div><section></section>');
 const box=d.querySelector('section'),message=d.querySelector('[role=status]');
 function show(i){
  if(scope!==receiptScope())return d.close();
  message.textContent='';box.onclick=null;
  d.querySelectorAll('[data-view-tab]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.viewTab===i)));
  if(i===1)return reviewMap(box);
  if(i===2){box.innerHTML=reviewYears(data);return}
  if(!i){box.innerHTML=data.details.map(([k,v])=>'<p style="display:flex;justify-content:space-between"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></p>').join('')+
  pulseHint('Berechnungsgrundlage','Alle Positionen der aktuellen Abrechnung einschließlich Direktzahlungen, ohne Vorschuss und automatische Beiträge. Kilometer laut Route. Freie Abgaben zählen nach Ortsnamen.')+
  '<h3>Abschlussprüfung</h3>'+(data.warnings.map(x=>'<p>'+esc(x)+'</p>').join('')||'Keine offenen Hinweise.');return}
  box.innerHTML='<label>PDF-Kurzbericht<select><option>Intern · Kennzahlen und Prüfhinweise</option><option>Öffentlich · Mengen und Strecke</option><option>Unterstützer · Dank und Mengen</option></select></label><p>Der ausführliche interne Abschlussbericht bleibt verfügbar. Für jede Kurzfassung die freigegebenen Fotos einzeln auswählen. Bilder können Personen und Orte zeigen.</p><div class="rbQuick">'+photos.map(({f},j)=>'<label><img alt="Foto '+(j+1)+'" width="104" height="80" style="object-fit:contain" data-fimg="'+esc(f.id)+'"><br><input type="checkbox" value="'+j+'"> Freigeben</label>').join('')+'</div><button class="primary" data-review-pdf>PDF erstellen</button>';
  fotoFill(box);
  const sel=box.querySelector('select'),btn=box.querySelector('[data-review-pdf]');
  sel.onchange=()=>box.querySelectorAll('input').forEach(x=>x.checked=false);
  btn.onclick=async()=>{
   if(scope!==receiptScope())return d.close();
   const kind=sel.selectedIndex,chosen=[...box.querySelectorAll('input:checked')].map(x=>photos[+x.value]);
   if(chosen.length&&!confirm(plural(chosen.length,'Bild','Bilder')+' für diese Ausgabe freigegeben?'))return;
   btn.disabled=true;message.textContent='PDF wird erstellt …';
   try{const blob=await reviewPdf(kind,chosen);if(d.open&&btn.isConnected)message.innerHTML=await saveBlob(blob,'WPK-'+['Intern','Oeffentlich','Unterstuetzer'][kind]+'.pdf')}
   catch(err){message.textContent=err.message}finally{btn.disabled=false}
  };
 }
 d.querySelectorAll('[data-view-tab]').forEach(b=>b.onclick=()=>show(+b.dataset.viewTab));show(0);
}
document.addEventListener('click',e=>{if(e.target.closest('[data-review]'))reviewOpen()});
// Local shortcuts and a bounded activity feed. Never persist deleted records.
var pulseSource=null,pulseLog=[],pulseBin=[],pulseSession='',pulseRefresh=()=>{};
function pulseReady(){
 const key=[C.konvoi?.id||'private',C.role,new Date().getFullYear()].join('/');
 if(pulseSource!==S||pulseSession!==key){pulseSource=S;pulseLog=[];pulseBin=[];pulseSession=key}
 pulseBin=pulseBin.filter(x=>Date.now()-x.time<900000);
}
function pulseChange(key,old,next){
 if(!next)return 'gelöscht';
 if(!old)return 'angelegt';if(typeof old!=='object'||typeof next!=='object')return 'geändert';
 const names={aufgaben:'Aufgaben',unterkuenfte:'Unterkünfte',kontakte:'Kontakte',centres:'Einrichtungen',paletten:'Paletten',fz:'Fahrzeuge',date:'Datum',time:'Uhrzeit',start:'Start',ziel:'Ziel',vias:'Stopps',name:'Name',datum:'Datum',pk:'Päckchen',ort:'Ort',fotos:'Fotos',proof:'Empfang',rows:'Einträge',bestand:'Bestand',tour:'Tour'};
 const fields=Object.keys(names).filter(k=>(k in old||k in next)&&JSON.stringify(old[k])!==JSON.stringify(next[k])).map(k=>names[k]+(Array.isArray(next[k])?' ('+next[k].length+')':''));
 return fields.length?fields.slice(0,4).join(', ')+' geändert':'geändert';
}
function pulseEvent(key,remote=false,by='',kind='geändert'){
 if(!key||key==='mitfahrer'||C.konvoi&&C.role==='helfer'&&!key.startsWith('abgabe:'))return;
 pulseReady();
 const time=Date.now(),label=key.startsWith('abr:')?'Abrechnung':({bericht:'Abschlussbericht',fahrerplan:'Fahrerplan',titelbild:'Titelbild',archiv:'Archiv'})[key]||secName(key),who=String(remote?by||'Anderes Gerät':MYNAME||'Dieses Gerät').slice(0,70);
 const first=pulseLog[0];
 if(first&&first.key===key&&first.who===who&&first.remote===remote&&time-first.time<3000){Object.assign(first,{time,kind,unread:remote})}
 else pulseLog.unshift({key,label,who,time,kind,remote,unread:remote});
 pulseLog.length=Math.min(60,pulseLog.length);pulseRefresh();
}
function pulseKeep(key,before,after){
 if(!before||!canEdit(key)||C.konvoi&&C.role==='helfer')return;
 pulseReady();
 const save=(type,row,label)=>{if(row?.id&&label)pulseBin.unshift({key,type,row:clone(row),label,time:Date.now()})};
 if(key.startsWith('abgabe:')&&!after&&!before.fotos?.length&&!before.proof)save('abgaben',before,before.ort||'Abgabe');
 for(const [section,field,label] of [['aufgaben','aufgaben','title'],['bestand','centres','name'],['unterkunft','unterkuenfte','name']]){
  if(key===section)for(const r of before[field]||[])if(!(after?.[field]||[]).some(a=>a.id===r.id))save(field,r,r[label]);
 }
 pulseBin.length=Math.min(pulseBin.length,12);if(pulseBin.length)setTimeout(pulseReady,900100);
}
function pulseRestore(x){
 pulseReady();if(!pulseBin.includes(x)||!canEdit(x.key)||C.konvoi&&C.role==='helfer')return false;
 const list=S[x.type]||(S[x.type]=[]);
 if(list.some(r=>r.id===x.row.id))return false;
 if(x.type==='abgaben'){
  const a=x.row,st=palStats(a.lkw,a.platz),plan=distPlan();
  if(Object.entries(a.pk||{}).some(([k,v])=>v>plan.stock[k]||a.lkw&&v>num(st.ld[k])-num(st.u[k])))return false;
 }
 list.push(clone(x.row));pulseBin=pulseBin.filter(i=>i!==x);touch(x.key);initAll();return true;
}
function pulseSearch(value){
 const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const words=norm(value).trim().split(/\s+/).filter(Boolean),out=[];
 if(!words.length||C.konvoi&&C.role==='helfer')return out;
 function add(type,label,extra,go){
  if(label&&words.every(w=>norm([type,label,extra].join(' ')).includes(w)))out.push({type,label,go});
 }
 for(const p of S.mf?.p||[])add('Mitfahrer',p.n,'','go-mfl');
 for(const n of brCrew())add('Besatzung',n,'','go-fahrzeuge');
 for(const x of fzRows())add('Fahrzeug',fpVehName(x),[x.o.kz,x.o.ruf,x.o.crew,x.o.leiter],'go-fahrzeuge');
 for(const u of uList())add('Unterkunft',u.name||u.addr,[u.addr,u.tel,u.von,u.bis],'go-unterkunft');
 for(const k of S.kontakte||[])add('Kontakt',k.name||k.rolle,[k.rolle,k.tel],'go-kontakte');
 for(const c of distPlaces())add('Einrichtung',c.name,[c.address,c.contact],()=>distOpen(c.id));
 for(const a of S.abgaben)add('Abgabe',a.ort,[a.datum,a.tour],()=>distFocus(a));
 for(const t of S.aufgaben||[])add('Aufgabe',t.title,[t.who,t.due],'edit:'+t.id);
 for(const r of ab.rows)add('Ausgabe',r.bez||r.art,[r.datum,r.betrag,r.info,r.art,r.beleg],()=>focusCost(r.id));
 for(const f of ab.belege)add('Beleg',f.name,[f.search,JSON.stringify(f.hints)],()=>showSavedReceipt(f.id));
 return out;
}
/* Herkunft Suche: Öffnet ein Treffer eine Seite, führt Zurück wieder in die Suche mit demselben Begriff. */
var pulseBack=null;
function pulseFind(run,q0){
 const d=financeDialog('Roadbook durchsuchen','<label>Person, Fahrzeug, Unterkunft, Kontakt, Abgabe oder Beleg<input type="search" autofocus style="width:100%" placeholder="Suchbegriff eingeben"></label><div data-found></div>');
 const input=d.querySelector('input'),out=d.querySelector('[data-found]'),scope=receiptScope();
 input.oninput=()=>{
  if(scope!==receiptScope())return d.close();
  const results=pulseSearch(input.value);out.textContent=results.length+' Treffer';
  for(const x of results.slice(0,60)){
   const btn=document.createElement('button');btn.style.cssText='display:block;width:100%;margin:6px 0;text-align:left;overflow-wrap:anywhere';
   btn.textContent=x.type+' · '+x.label;btn.onclick=()=>{const q=input.value,before=APP.pid;d.close();if(scope!==receiptScope())return;typeof x.go==='function'?x.go():run(x.go);if(APP.pid&&APP.pid!==before&&history.state&&history.state.pid===APP.pid){pulseBack={q,pid:APP.pid,run};APP.back={tab:APP.tab,pid:'',label:'Suche'};try{history.replaceState({...history.state,back:APP.back},'');}catch{}headUpdate();}};out.append(btn);
  }
  if(results.length>60)out.append('Bitte Suche eingrenzen.');
 };
 if(q0){input.value=q0;input.oninput();}
 input.focus();
}
function pulseHistory(run){
 pulseReady();
 const bin=pulseBin.slice(),d=financeDialog('Aktivität','<p>Letzte Änderungen dieser Sitzung · Zeitpunkt auf diesem Gerät. Namen sind selbst gewählte Anzeigenamen.</p><button data-status>Abgleich und Geräte</button>'+
 (bin.length?'<h3>Wiederherstellen · 15 Minuten</h3>'+bin.map((x,i)=>'<button data-restore="'+i+'">'+esc(x.label)+'</button>').join(''):'')+
 (pulseLog.map(x=>'<p>'+(x.unread?'● ':'')+'<b>'+esc(x.label)+'</b> · '+esc(x.kind)+'<br><small>'+esc(x.who)+' · '+new Date(x.time).toLocaleTimeString('de-DE')+(x.remote?' · empfangen':' · lokal')+'</small></p>').join('')||'<p>Noch keine Änderungen.</p>'));
 pulseLog.forEach(x=>x.unread=false);pulseRefresh();
 d.querySelector('[data-status]').onclick=()=>{d.close();run('syncinfo')};
 d.querySelectorAll('[data-restore]').forEach(b=>b.onclick=()=>{d.close();toast(pulseRestore(bin[b.dataset.restore])?'Wiederhergestellt.':'Bestand, Datenstand oder Frist prüfen.')});
}
function pulseStyle(){
 document.body.classList.toggle('rbCompact',!!P.compact);
 if($('pulseCss'))return;
 const style=document.createElement('style');style.id='pulseCss';
 style.textContent='.rbCompact :is(.opgrid,.cargoTiles,.abg1,.tkg,.row){gap:5px!important}.rbCompact :is(.dcard,.opcard,.stbody,.abbody,.opitem,.card,.abpos,.tkc){padding:8px!important;margin-block:4px!important}.rbCompact :is(h2,h3,p){margin-block:5px!important}.rbCompact .panel{padding-block:5px!important}.rbQuick{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.rbQuick button{padding:8px 11px;min-height:38px}.rbHint{font-size:13px;margin:6px 0;line-height:1.45}.rbHint summary{cursor:pointer;font-weight:600}';
 document.head.append(style);
}
function pulseHint(title,body){return '<details class="rbHint"><summary>ⓘ '+esc(title)+'</summary>'+esc(body)+'</details>'}
function pulseChoices(){return ['strecke','fahrplan','fahrzeuge','unterkunft','kontakte','laender','sprache','ladeplan','abgaben','tank','auslagen','bericht'].map(k=>[k,itemOf(k)?.it.t||k])}
function pulseToday(r,b,day){
 pulseReady();
 const rows=[],due=(S.aufgaben||[]).filter(t=>!t.done&&t.due&&t.due<=day).sort((a,b)=>a.due.localeCompare(b.due));
 for(const p of r.points)for(const t of p.times)if(S.date&&t.type==='dep'&&Number.isFinite(t.eta)&&zYmd(new Date(t.eta))===day&&!Number.isFinite(t.real))rows.push(b('route',new Date(t.eta).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})+' · '+p.name));
 for(const t of due)rows.push(b('edit:'+t.id,(t.due<day?'Überfällig · ':'')+t.title+(t.who?' · '+t.who:'')));
 for(const u of uList())if(u.von<=day&&u.bis>=day)rows.push(b('go-unterkunft',(u.bis===day?'Abreise · ':'Übernachtung · ')+(u.name||u.addr)));
 for(const c of distPlaces())if(c.day===day)rows.push(b('places',c.name+' · '+S.abgaben.filter(a=>a.centre===c.id).reduce((n,a)=>n+sumObj(a.pk),0)+' / '+sumObj(c.pk)));
 const drops=S.abgaben.filter(a=>a.datum===day&&sumObj(a.pk));if(drops.length)rows.push(b('go-abgaben',drops.length+' Übergaben · '+drops.reduce((n,a)=>n+sumObj(a.pk),0)+' Stück'));
 const unread=pulseLog.filter(x=>x.unread).length;
 return '<div class="rbQuick">'+b('find','Suche')+b('activity','Aktivität'+(unread?' · '+unread:''))+b('shortcuts','Favoriten')+pulseChoices().filter(([k])=>P.shortcuts?.includes(k)).map(([k,l])=>b('go-'+k,l)).join('')+'</div>'+
 (rows.length?'<details class="rbHint"><summary>Heute · '+esc(dde(day))+' · '+plural(rows.length,'Eintrag','Einträge')+'</summary><div class="rbQuick">'+rows.join('')+'</div></details>':'');
}
/* Einsatzansicht: bestehende Speicherung, Rollen und Konfliktprüfung weiterverwenden. */
(function(){
 SECT.aufgaben=['aufgaben'];SECT.zeitbuch=['zeitbuch'];SECT.umladen=['umladen'];
 const el=id=>document.getElementById(id), E=x=>esc(String(x??'')), today=()=>zYmd(new Date());
 const writable=()=>!C.konvoi||C.role!=='helfer';
 const b=(action,label,cls='')=>'<button type="button" class="'+cls+'" data-ops="'+E(action)+'">'+E(label)+'</button>';
 const line=(label,val)=>'<div class="opline"><span>'+E(label)+'</span><strong>'+E(val)+'</strong></div>';
 const field=(title,key,type='text',value='',opts='')=>'<label>'+E(title)+'<input name="'+key+'" type="'+type+'" value="'+E(value)+'" '+opts+'></label>';
 const opt=(key,label,yes)=>'<option value="'+E(key)+'"'+(yes?' selected':'')+'>'+E(label)+'</option>';
 const select=(title,key,html)=>'<label>'+title+'<select name="'+key+'">'+html+'</select></label>';
 const empty=t=>'<p class="opnote">'+E(t)+'</p>';
 const prefs=()=>P.cockpit||(P.cockpit={});
 const tasks=()=>S.aufgaben||[];
 const ctx=()=>C.konvoi?.id||'privat';
 let resetting=false;
 let historyStack=[],lastS=S,scope=ctx(),undoing=false,stamp=0,trip=false,ready=[],timer;
 const undoNames={aufgaben:'Aufgaben',zeitbuch:'Fahrtzeiten',umladen:'Umladung',checklisten:'Checkliste',konvoi:'Konvoi',bestand:'Ladeliste',strecke:'Strecke',unterkunft:'Unterkunft',fahrzeuge:'Fahrzeuge',beitraege:'Beiträge',rueck:'Rückfahrt'};
 function resetContext(){
  if(lastS!==S||scope!==ctx()){lastS=S;scope=ctx();historyStack=[];stamp=0;ready=[];trip=false;if(dialog.open)dialog.close();}
 }
 function remember(keys,labels){
  resetContext();if(undoing||resetting||!keys.length)return;
  if(keys.includes('mitfahrer')||keys.includes('archiv')){historyStack=[];return;}
  const raw=localStorage.getItem(C.konvoi&&!C.owner?guestKey():KEY);
  const old=raw?JSON.parse(raw):D0(), changes=[];
  for(const k of new Set(keys)){
   if(!canEdit(k)||(!undoNames[k]&&!/^(abgabe|tank):/.test(k)))continue;
   const before=k.startsWith('abgabe:')?(old.abgaben||[]).find(a=>a.id===k.slice(7))||null:k.startsWith('tank:')?old.tank?.[k.slice(5)]||null:Object.fromEntries(SECT[k].map(p=>[p,old[p]??null]));
   const after=JSON.stringify(pack(k));pulseKeep(k,before,pack(k));labels[k]=pulseChange(k,before,pack(k));
   if(JSON.stringify(before)===after||after?.length>500000||before?.fotos?.length&&!pack(k))continue;
   changes.push({k,before,after});
  }
  if(!changes.length)return;
  const prev=historyStack.at(-1),focus=document.activeElement,now=Date.now();
  if(prev&&prev.focus===focus&&focus?.matches('input,textarea')&&now-prev.time<1200&&changes.length===1&&prev.changes.length===1&&prev.changes[0].k===changes[0].k&&prev.changes[0].after===JSON.stringify(changes[0].before)){
   prev.changes[0].after=changes[0].after;prev.time=now;
  }else historyStack.push({changes,time:now,focus});
  if(historyStack.length>12)historyStack.shift();
 }
 function undo(){
  resetContext();const entry=historyStack.pop();if(!entry)return;
  if(entry.bill){
   if(!writable()||JSON.stringify(ab.rows)!==entry.after){toast('Die Abrechnung wurde inzwischen geändert.');return;}
   undoing=true;
   try{ab.rows=entry.bill;abSave();drawAbr();toast('Ausgabe zurückgenommen');}finally{undoing=false;}
   return;
  }
  if(entry.changes.some(x=>!canEdit(x.k)||JSON.stringify(pack(x.k))!==x.after)){toast('Der Stand hat sich geändert. Rücknahme übersprungen.');return;}
  undoing=true;
  try{
   entry.changes.forEach(({k,before})=>{if(SECT[k]){for(const p of SECT[k])S[p]=before[p]??D0()[p];}else unpack(k,before);});
   normalize();touch(...entry.changes.map(x=>x.k));forceFill=true;initAll();if(APP.pid==='check')chkDraw();if(APP.pid==='fahrer')fmDraw();
   toast('Änderung zurückgenommen');
  }finally{undoing=false;}
 }
 const pending=()=>new Set([...Object.keys(C.dirty||{}),...sendingSections,...Object.keys(AS.dirty||{}),...Object.keys(AS.sending||{})]).size;
 function heroStatus(){const off=!navigator.onLine||C.offlineSid||C.state==='off';return storageIssues.size||pending()||(off&&C.konvoi)||/prüfen|fehlen/.test(deviceSummary())?b('ready',status(),'opstatus'):'';}
 function status(){
  const n=pending(),offline=!navigator.onLine||C.offlineSid||C.state==='off';
  return (storageIssues.size?'Speicherfehler':offline?'Offline / getrennt':C.konvoi?'Gemeinsame Mappe':'Nur lokal')+' · '+n+' offen · '+deviceSummary()+(stamp&&C.konvoi?' · Abgleich '+new Date(stamp).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'');
 }
 function clearUndo(){pulseBin=[];pulseLog=[];historyStack=[];resetting=true;queueMicrotask(()=>{resetting=false;schedule();});}
 el('rstGo').addEventListener('click',clearUndo,true);
 const originalBill=abSave;
 abSave=function(){
  resetContext();
  if(!undoing&&!resetting&&writable())try{
   const prev=JSON.parse(localStorage.getItem(akey())||'{}'),bill=prev.rows||[],after=JSON.stringify(ab.rows);
   if(JSON.stringify(bill)!==after&&JSON.stringify(prev.belege||[])===JSON.stringify(ab.belege||[])){
    const last=historyStack.at(-1),now=Date.now(),focus=document.activeElement;
    if(last?.bill&&last.focus===focus&&focus?.matches('input,textarea')&&now-last.time<1200&&last.after===JSON.stringify(bill)){
     last.after=after;last.time=now;
    }else historyStack.push({bill,after,focus,time:now});
    if(historyStack.length>12)historyStack.shift();
   }
  }catch{}
  originalBill();pulseEvent('abr:local');schedule();
 };
 const originalAbState=abState;
 abState=function(kind,msg){originalAbState(kind,msg);if(kind==='ok'&&C.konvoi&&!pending())stamp=Date.now();schedule();};
 const originalSync=setSync;
 setSync=function(kind,msg){originalSync(kind,msg);resetContext();if(kind==='ok'&&C.konvoi&&!pending())stamp=Date.now();schedule();};
 const originalTouch=touch;
 touch=function(...keys){const labels={};try{remember(keys,labels);}catch(err){console.warn('Rücknahme nicht verfügbar',err);}originalTouch(...keys);if(!resetting)for(const k of keys)pulseEvent(k,false,'',labels[k]||'geändert');schedule();};
 const baseSecName=secName;
 secName=function(k){return undoNames[k]||baseSecName(k);};
 const originalRender=rerender;
 rerender=function(k){originalRender(k);if(k==='checklisten'&&APP.pid==='check')chkDraw();schedule();};
 function fleet(){
  const rows=lkwList().map(x=>{const k=lkwKey(x),load=Object.values(S.paletten?.[k]||{}).reduce((n,v)=>n+sumObj(v.pk||{}),0);
   return {k,name:lkwName(x),load,net:0,used:0,left:load};});
  const by=k=>rows.find(r=>r.k===k);
  let loose=0,used=0,orphan=false;
  for(const a of S.abgaben){let r=by(a.lkw),n=sumObj(a.pk||{});used+=n;if(r)r.used+=n;else loose+=n;}
  for(const m of S.umladen||[]){const a=by(m.from),z=by(m.to);if(!a||!z){orphan=true;continue;}a.net-=num(m.n);z.net+=num(m.n);}
  for(const r of rows)r.left=r.load+r.net-r.used;
  const load=sumObj(loadedByCat());
  return {rows,loose,orphan,load,used,left:load-used};
 }
 function route(back=trip){
  const rows=withTrip(back?S.rueck:null,()=>sched().rows.filter(r=>isStop(r.s)));
  let shift=0,previous=0,bad=false;
  const points=rows.map((r,i)=>{
   const key=(back?'r:':'h:')+r.s.key,actual=S.zeitbuch?.[key]||{},name=r.s.o.name||(!i?'Start':i===rows.length-1?'Ziel':'Stopp '+i);
   const times=(i===0?['dep']:i===rows.length-1?['arr']:['arr','dep']).map(type=>{
    const plan=+r[type],real=Date.parse(actual[type]||'');
    if(Number.isFinite(real)){if(real<previous)bad=true;previous=real;shift=real-plan;}
    return {type,plan,real,eta:plan+shift,delta:Math.round(shift/60000)};
   });
   return {key,name,km:r.km,times,pause:isPause(r.s)};
  });
  const done=points.findLastIndex(p=>Number.isFinite(p.times.at(-1).real)),next=points[done+1],end=points.at(-1);
  return {points,next,end,bad,shift:Math.round(shift/60000),remaining:Math.max(0,(end?.km||0)-(points[done]?.km||0)),pause:points.slice(done+1).find(p=>p.pause)};
 }
 function alerts(){
  const f=fleet(),out=[],warn=(msg,id)=>out.push([msg,id]);
  if(f.left<0)warn('Abgaben übersteigen die Ladung um '+(-f.left),'abgaben');
  if(f.orphan)warn('Fahrzeug einer Umladung fehlt','ladeplan');
  if(f.loose&&f.rows.length)warn(f.loose+' Päckchen ohne Lkw-Zuordnung','abgaben');
  f.rows.filter(r=>r.left<0).forEach(r=>warn(r.name+' hat '+(-r.left)+' Päckchen zu wenig','ladeplan'));
  const pal=sumObj(palAll());if(pal&&pal!==f.load)warn('Ladeplan und Gesamtbestand weichen ab','ladeplan');
  const cats=loadedByCat(),used={};
  for(const a of S.abgaben)for(const [k,v] of Object.entries(a.pk||{}))used[k]=(used[k]||0)+num(v);
  for(const [x,xn] of SX)for(const [y,yn] of AG)if((used[x+y]||0)>num(cats[x+y]))warn(xn+' · '+yn+' über Bestand','abgaben');
  if([S.bestand,...S.abgaben.map(a=>a.pk)].some(o=>Object.values(o||{}).some(v=>num(v)<0||!Number.isInteger(num(v)))))warn('Päckchenmengen müssen ganze, positive Zahlen oder null sein','abgaben');
  if(!writable())return out;
  if(!S.date||!S.time)warn('Abfahrtsdatum oder Uhrzeit fehlt','konvoi');
  if(!S.start.name||!S.ziel.name)warn('Start oder Ziel fehlt','strecke');
  if(S.speed!==''&&(num(S.speed)<=0||num(S.speed)>130))warn('Durchschnittsgeschwindigkeit prüfen','konvoi');
  if(S.legKm.some(k=>num(k)<0)||route(false).bad||(rueckOn()&&route(true).bad))warn('Kilometer oder Reihenfolge der Zeiten prüfen','strecke');
  if(uList().some(u=>u.von&&u.bis&&u.bis<=u.von))warn('Abreise liegt nicht nach der Anreise','unterkunft');
  for(const t of Object.values(S.tank||{})){
   let km=num(t.kmA);if((t.rows||[]).some(r=>{let v=num(r.km),bad=v&&v<km;if(v)km=v;return bad||num(r.menge)<0||num(r.betrag)<0;})||num(t.kmE)&&num(t.kmE)<km){warn('Kilometerfolge, Liter oder Tankkosten prüfen','tank');break;}
  }
  if(ab.rows.some(r=>num(r.betrag)<0||curOf(r)!=='EUR'&&num(r.kurs)<=0))warn('Betrag oder Wechselkurs prüfen','auslagen');
  return out;
 }
 const dateTime=t=>new Date(t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 const diff=n=>n===0?'pünktlich':(n>0?'+':'')+n+' Min.';
 function localTime(t){let d=new Date(t);return zYmd(d)+'T'+d.toTimeString().slice(0,5);}

 const dialog=document.createElement('dialog');dialog.id='opDialog';dialog.className='opbox';dialog.setAttribute('aria-labelledby','opTitle');document.body.append(dialog);
 const home=el('opHome');
 const bar=document.createElement('div');bar.className='opbox';bar.id='opBar';el('v-planung').querySelector('.tiles').before(bar);
 function slot(id,label,action){
  let anchor=el(id);if(anchor)anchor.insertAdjacentHTML('beforebegin','<div class="opbox opentry">'+b(action,label)+'</div>');
 }
 slot('stations','Soll / Ist und Ankunftsprognose','route');slot('fmbody','Fahrtzeiten erfassen','route');slot('chkbody','Aufgaben und Termine','tasks');slot('psum','Bestände und Umladungen','stock');slot('tank','Eingaben prüfen','alerts');slot('best','Bestand prüfen','stock');
 const sync=el('syncstate');sync.tabIndex=0;sync.setAttribute('role','button');sync.title='Cockpit und Datenabgleich';sync.dataset.ops='hub';
 sync.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();opTrigger=sync;open('hub');}});
 /* Am Laptop öffnen Menüs am auslösenden Knopf und Stellplätze neben der Kachel; am Handy bleiben sie unten. */
 let opTrigger=null,anchorTo=null;
 const wide=()=>innerWidth>=900&&typeof matchMedia==='function'&&matchMedia('(pointer:fine)').matches;
 function anchor(d,t,side){
  d.classList.remove('anch');d.style.left=d.style.top=d.style.maxHeight=d.style.transformOrigin='';d._anchor=null;
  if(!t||!t.isConnected||d.contains(t)||!wide())return;
  const r=t.getBoundingClientRect();if(!r.width&&!r.height)return;
  d._anchor=[t,side];d.classList.add('anch');
  const W=innerWidth,H=innerHeight,w=d.offsetWidth,h=d.offsetHeight;let x,y;
  if(side==='beside'){x=r.right+12;if(x+w>W-16)x=r.left-12-w;if(x<16)x=Math.min(Math.max(16,r.left),W-16-w);y=Math.min(Math.max(16,r.top-24),H-16-h);}
  else{x=Math.min(Math.max(16,r.left+r.width/2-w/2),W-16-w);y=r.bottom+8;if(y+h>H-16&&r.top-8-h>=16)y=r.top-8-h;}
  y=Math.max(16,y);d.style.left=Math.round(x)+'px';d.style.top=Math.round(y)+'px';d.style.maxHeight=Math.round(H-y-16)+'px';
  d.style.transformOrigin=Math.round(r.left+r.width/2-x)+'px '+Math.round(r.top+r.height/2-y)+'px';
 }
 function outside(d,e){const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom);}
 window.addEventListener('resize',()=>{for(const d of [dialog,el('dropSheet')])if(d&&d.open&&d._anchor)anchor(d,d._anchor[0],d._anchor[1]);});
 dialog.addEventListener('close',()=>anchor(dialog,null));
 dialog.addEventListener('click',e=>{if(dialog.classList.contains('anch')&&outside(dialog,e))dialog.close();});
 function panel(title,content){
  const pos=dialog.open?dialog.scrollTop:0,fresh=!dialog.open;
  dialog.innerHTML='<div class="ophead"><h2 id="opTitle">'+E(title)+'</h2>'+b('close','Schließen')+'</div><div class="opcontent">'+content+'</div>';
  if(fresh){dialog.showModal();anchor(dialog,anchorTo,'below');}dialog.scrollTop=pos;
 }
 /* Menü „Mehr“: gruppiert, ohne Verweis auf das Cockpit selbst. Die Gruppe des aktuellen Bereichs steht oben. */
 function hubHtml(){
  const w=writable(),undo=undoButton(),G=[
   ['unterwegs','Unterwegs',b('travel','Unterwegs-Seiten')+(w?b('route','Soll / Ist')+b('tasks','Aufgaben')+b('check','Checklisten')+b('departure','Abfahrtscheck'):'')],
   ['paeckchen','Päckchen',b('stock','Bestände')+b('give','Freie Abgabe')],
   ['abrechnung','Abrechnung',w?b('cost','+ Ausgabe')+b('fuel','+ Tanken'):''],
   ['daten','Daten und Gerät',w?b('syncinfo','Abgleich und Geräte')+b('vault','Datensicherung')+b('package','Offline-Reisepaket')+b('ready','Systemcheck · Offline prüfen')+b('alerts','Prüfhinweise · '+alerts().length)+b('prefs','Anpassen'):b('syncinfo','Abgleich und Geräte')+b('ready','Offline prüfen')]
  ].filter(g=>g[2]);
  const first={paeckchen:'paeckchen',abrechnung:'abrechnung',planung:'unterwegs'}[APP.tab],i=G.findIndex(g=>g[0]===first);
  if(i>0)G.unshift(G.splice(i,1)[0]);
  return '<div id="opPending">'+E(status())+'</div>'+(undo?'<div class="oprow">'+undo+'</div>':'')+G.map((g,k)=>{const top=k===0&&g[0]===first;return '<section class="ophub'+(top?' first':'')+'" data-hub="'+g[0]+'"><h3>'+E(g[1])+(top?'<small>passend zur Seite</small>':'')+'</h3><div class="oprow">'+g[2]+'</div></section>';}).join('');
 }
 const listButtons=()=>b('departure','Abfahrtscheck')+b('package','Offline-Reisepaket')+b('vault','Datensicherung')+b('syncinfo','Abgleich und Geräte')+b('ready','Systemcheck · Offline prüfen')+b('alerts','Prüfhinweise · '+alerts().length)+b('prefs','Anpassen');
 function undoButton(){
  const last=historyStack.at(-1);return last?b('undo','Rückgängig · '+(last.bill?'Ausgabe':undoNames[last.changes[0].k]||secName(last.changes[0].k))):'';
 }
 function card(action,title,value,hint){
  const symbol=({route:'route','go-strecke':'route',stock:'gift',tasks:'doc',check:'book','go-unterkunft':'bed','go-auslagen':'coins','go-beitraege':'users'})[action]||'doc';
  return '<button type="button" class="opcard" data-ops="'+action+'">'+ico(symbol)+'<small>'+E(title)+'</small><strong>'+E(value)+'</strong><span>'+E(hint)+'</span></button>';
 }
// Übersicht und Historie verwenden die gleichen Mengen wie der Ladeplan.
 const cargoPrefs=()=>P.cargo||(P.cargo={});
 const cargo=el('ladeplan'), frame=document.createElement('div'),sheet=document.createElement('dialog');
 frame.id='truckFrame';sheet.id='dropSheet';sheet.setAttribute('aria-label','Stellplatz und Abgabe');
 sheet.innerHTML='<div id="paled"></div>';cargo.replaceChildren(frame,sheet);
 let previousTruck='',priorPersonal='',lastPosition=0,expandedFree=false,expandedDone=false,truckScope='',lastSource=null;
 function chooseTruck(list){
  const personal=lkwKeyIfPresent(list,prefs().veh);
  const scope=ctx()+'|'+(S.tour||'');
  if(scope!==truckScope||priorPersonal!==personal||!list.some(x=>lkwKey(x)===selL)){
   const saved=cargoPrefs().last;
   selL=(saved?.scope===scope&&saved.personal===personal&&lkwKeyIfPresent(list,saved.truck))||personal||lkwKey(list[0]);
   priorPersonal=personal;truckScope=scope;
  }
  if(previousTruck!==selL){lastPosition=0;expandedFree=false;expandedDone=false;previousTruck=selL;}
 }
 function lkwKeyIfPresent(list,key){const x=list.find(x=>vehKey(x)===key||lkwKey(x)===key);return x?lkwKey(x):'';}
 function dropLabel(count,drafts){return plural(count,'Abgabe','Abgaben')+(drafts?' · '+plural(drafts,'Entwurf','Entwürfe'):'');}
 function recentDrops(){
  return S.abgaben.slice().reverse().sort((a,z)=>(z.datum||'').localeCompare(a.datum||'')||(z.updated||0)-(a.updated||0));
 }
 function cargoSummary(){
  const f=fleet(),completed=recentDrops().filter(a=>sumObj(a.pk)>0),last=completed[0],percent=f.load?Math.round(f.used*100/f.load):0;
  let warnings=alerts().filter(x=>['abgaben','ladeplan'].includes(x[1])).map(x=>x[0]);
  for(const r of f.rows)for(let i=1;i<=PL;i++){
   const st=palStats(r.k,i);
   if(Object.keys(st.u).some(k=>num(st.u[k])>num(st.ld[k])))warnings.push(r.name+' · Stellplatz '+i+' überbucht');
  }
  const ld=loadedByCat(),used={};
  S.abgaben.forEach(a=>Object.entries(a.pk||{}).forEach(([k,v])=>used[k]=(used[k]||0)+num(v)));
  const ages=AG.map(([key,label])=>{
   const total=o=>SX.reduce((n,[x])=>n+num(o[x+key]),0),l=total(ld),u=total(used);
   return '<tr><th scope="row">'+E(label.split(' ')[0])+'</th><td>'+l+'</td><td>'+u+'</td><td><b>'+ (l-u)+'</b></td></tr>';
  }).join('');
  const tile=(key,name,label,icon)=>'<button type="button" data-ops="'+key+'">'+ico(icon)+'<b>'+name+'</b><small>'+E(label)+'</small></button>';
  return '<div class="cargoSummary">'+(warnings.length?'<div class="cargoWarn" role="status">'+E(warnings[0])+(warnings.length>1?' · +'+(warnings.length-1):'')+b('stock','Prüfen')+'</div>':'')+
  '<div class="dcard cargoTotal"><strong>'+uxN(f.left)+' Päckchen an Bord</strong><progress max="100" value="'+Math.max(0,Math.min(percent,100))+'" aria-label="Anteil verteilt"></progress><div><span>'+uxN(f.load)+' geladen</span><b>'+uxN(f.used)+' verteilt · '+percent+' %</b></div></div>'+
  '<details class="dcard cargoAge"><summary>Bestand nach Altersgruppen</summary><table><thead><tr><th>Alter</th><th>Geladen</th><th>Verteilt</th><th>Rest</th></tr></thead><tbody>'+ages+'</tbody><tfoot><tr><th>Gesamt</th><td>'+f.load+'</td><td>'+f.used+'</td><td>'+f.left+'</td></tr></tfoot></table></details>'+
  distButton()+'<div class="cargoTiles">'+tile('drop','Abgabe erfassen','Sprechen oder tippen','gift')+tile('go-ladeplan','Ladeplan',f.rows.length+' Lkw','plan')+tile('go-anbord','Bestand an Bord','Details und Umladungen','box')+tile('go-abgaben','Abgabehistorie',E(dropLabel(completed.length,S.abgaben.length-completed.length)),'list')+'</div>'+
  (last?'<button type="button" class="cargoLast" data-ops="latest"><small>Letzte Abgabe · '+E(dde(last.datum||''))+'</small><b>'+E(last.ort||'Ort offen')+' · '+sumObj(last.pk)+' Päckchen ›</b></button>':'')+
  (!f.load&&writable()?b('go-ladeliste','Ladeliste einlesen','cargoImport'):'')+'</div>';
 }
 DASH.paeckchen=cargoSummary;delete DASHC.paeckchen;
 const graphic=drawPalView;
 function slotButton(i,st){
  const labels=palAges(st).filter(a=>a.r>0).map(a=>AGS[a.k][1]).join(' · ');
  const info=!st.tot&&!st.ab?'Frei':st.rem===0?'Entladen':st.rem+' von '+st.tot+' verfügbar';
  return '<button type="button" data-platz="'+i+'" class="cargoSlot'+(lastPosition===i?' lastSlot':'')+'"><span><b>Platz '+String(i).padStart(2,'0')+'</b> '+E(labels)+'</span><small>'+info+' ›</small></button>';
 }
 drawPalView=function(){
  const box=el('palsvg');if(!box)return;
  const full=cargoPrefs().full===true;
  const switcher='<div class="cargoSwitch"><button type="button" data-view="list" aria-pressed="'+!full+'">Kompakt</button><button type="button" data-view="truck" aria-pressed="'+full+'">Lkw-Ansicht</button></div>';
  if(full){
   graphic();
   box.querySelectorAll('[data-platz]').forEach(btn=>{
    const i=+btn.dataset.platz,st=palStats(selL,i);
    if(st.tot&&st.rem===0){btn.classList.add('drained');btn.setAttribute('aria-label','Platz '+i+' entladen');}
    btn.classList.toggle('lastSlot',lastPosition===i);
   });
  }else{
   const active=[],free=[],done=[];
   for(let i=1;i<=PL;i++){
    const st=palStats(selL,i);
    (!st.tot&&!st.ab?free:st.rem===0?done:active).push(slotButton(i,st));
   }
   const fold=(id,list,text,on)=>list.length?'<details data-slots="'+id+'" '+(on?'open':'')+'><summary>'+list.length+' '+text+'</summary>'+list.join('')+'</details>':'';
   box.innerHTML='<div class="cargoList">'+(active.join('')||empty('Keine Päckchen auf belegten Stellplätzen verfügbar.'))+fold('done',done,'entladen',expandedDone)+fold('free',free,'frei',expandedFree)+'</div>';
   palSum();
  }
  box.insertAdjacentHTML('afterbegin',switcher);
  const truck=fleet().rows.find(x=>x.k===selL);
  if(truck){
   const summary=el('palsum').children;
   summary[1].querySelector('b').textContent=truck.used;
   summary[2].querySelector('b').textContent=truck.left;
   if(truck.net)summary[0].querySelector('span').textContent='geladen · Umladung '+(truck.net>0?'+':'')+truck.net;
  }
  if(sheet.open)validateDrop();
 };
 function closeDrop(){
  const pos=selP;if(!pos)return;
  lastPosition=pos;selP=0;pabReset();if(sheet.open)sheet.close();el('paled').replaceChildren();
  const st=palStats(selL,pos);if(!st.rem&&st.tot)expandedDone=true;if(!st.tot)expandedFree=true;
  drawPalView();
  const back=frame.querySelector('[data-platz="'+pos+'"]');
  if(back&&APP.pid==='ladeplan'){back.focus({preventScroll:true});back.scrollIntoView({block:'nearest'});}
 }
 distPick=function(p,c){
  openPanel('ladeplan',true);selL=p.truck;drawLadeplan();openDrop(p.p);
  if(c){PAB.centre=c.id;PAB.ort=c.name;PAB.pk={...p.pk};drawPalEditor();validateDrop()}
 };
 distFocus=function(a,photo){openPanel('abgaben',true);clearFilters();focusDrop(a);if(photo)[...el('abglist').querySelectorAll('.abg')].find(x=>x.dataset.id===a.id)?.querySelector('[data-fadd]')?.click()};
 function openDrop(i){
  if(!i||!el('palsvg'))return;
  pabReset();selP=i;
  const r=route(),visited=r.points.findLast(x=>x.times.some(t=>Number.isFinite(t.real)));
  PAB.ort=visited&&visited!==r.points[0]?visited.name:(r.points[1]?.name||S.ziel.name||'');
  if(PAB.ort==='Ziel')PAB.ort=S.ziel.name||'';
  drawPalEditor();sheet.showModal();anchor(sheet,APP.pid==='ladeplan'?frame.querySelector('[data-platz="'+i+'"]'):null,'beside');sheet.scrollTop=0;validateDrop();
 }
 sheet.addEventListener('cancel',e=>{e.preventDefault();closeDrop();});
 sheet.addEventListener('close',()=>anchor(sheet,null));
 sheet.addEventListener('click',e=>{if(sheet.classList.contains('anch')&&outside(sheet,e))closeDrop();});
 cargo.addEventListener('toggle',e=>{if(e.target.dataset.slots==='done')expandedDone=e.target.open;if(e.target.dataset.slots==='free')expandedFree=e.target.open;},true);
 cargo.addEventListener('click',e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset;
  if(d.lkw){cargoPrefs().last={scope:truckScope,personal:priorPersonal,truck:d.lkw};savePrefs();return;}
  if(d.view){cargoPrefs().full=d.view==='truck';savePrefs();drawPalView();}
  else if(d.platz)openDrop(+d.platz);
  else if(d.act==='palclose')closeDrop();
  else if(d.pick){
   const st=palStats(selL,selP),k=d.pick,n=d.qty==='all'?Math.max(0,num(st.ld[k])-num(st.u[k])):+d.qty;
   PAB.pk[k]=n;pabRefresh(k);
  }else return;
  e.stopImmediatePropagation();
 },true);
 function validateDrop(){
  if(!selP)return false;
  const st=palStats(selL,selP),n=sumObj(PAB.pk),r=fleet(),truck=r.rows.find(x=>x.k===selL);
  const items=Object.entries(PAB.pk);
  const invalid=Array.from(sheet.querySelectorAll('[data-pab]')).find(x=>!pabInputValid(x))?.dataset.pab||items.find(([,v])=>!Number.isSafeInteger(v)||v<0)?.[0];
  const excess=items.find(([k,v])=>v>Math.max(0,num(st.ld[k])-num(st.u[k])))?.[0];
  const bad=!!invalid||!!excess||n>st.rem||n>r.left||!truck||n>truck.left;
  const text=el('dropBalance'),save=sheet.querySelector('[data-pabok]');
  if(text){
   const message=invalid?vLabel(invalid)+' · Bitte eine ganze Zahl ab 0 eingeben.':
    bad?(excess?vLabel(excess)+' · ':'')+'Menge übersteigt den verfügbaren Bestand.':
    'Danach am Stellplatz · '+(st.rem-n)+' Päckchen';
   if(text.textContent!==message)text.textContent=message;
   text.classList.toggle('cargoWarn',bad);
  }
  if(save){save.disabled=bad||!n;save.textContent=bad?'Abgabe speichern':pabSumTxt();}
  return !bad&&n>0;
 }
 const origEditor=drawPalEditor;
 drawPalEditor=function(){
  if(!selP||APP.pid!=='ladeplan')return;
  origEditor();validateDrop();
 };
 const origRefresh=pabRefresh;
 pabRefresh=function(key){origRefresh(key);validateDrop();};
 cargo.addEventListener('input',validateDrop);
 const origSave=pabSave;
 pabSave=function(){if(!validateDrop())return;const o=APP.back;if(o&&o.tab!==APP.tab&&history.state?.pid===APP.pid)toastNext={label:'Zurück zu '+o.label,fn:()=>closePanel(true)};origSave();toastNext=null;closeDrop();};
 const originalTruck=drawLadeplan;
 drawLadeplan=function(){
  const list=lkwList();
  if(sheet.open&&(!list.some(x=>lkwKey(x)===selL)||lastSource!==S))closeDrop();
  if(list.length&&!sheet.open)chooseTruck(list);
  lastSource=S;originalTruck();
 };
 const hist=document.createElement('div');hist.id='dropFilters';el('abglist').before(hist);
 let filter={truck:'',place:'',date:''};
 function historyControls(){
  hist.innerHTML='<div class="filterFields">'+select('Lkw','truck',opt('','Alle',!filter.truck)+lkwList().map(x=>opt(lkwKey(x),lkwName(x),filter.truck===lkwKey(x))).join('')+opt('_','Ohne Lkw',filter.truck==='_'))+field('Ort','place','search',filter.place)+field('Datum','date','date',filter.date)+'</div>'+b('clearDrops','Filter löschen')+b('drop','+ Abgabe')+'<div id="dropTotals" aria-live="polite"></div>';
 }
 function filterDrops(){
  if(!el('dropTotals'))return;
  const rows=recentDrops(),days=new Map(),nodes=new Map([...el('abglist').querySelectorAll('.abg')].map(n=>[n.dataset.id,n]));
  let sum=0,count=0,drafts=0;
  rows.forEach((a,i)=>{
   const node=nodes.get(a.id);if(!node)return;
   const hit=(!filter.truck||(a.lkw||'_')===filter.truck)&&(!filter.date||filter.date===a.datum)&&String(a.ort||'').toLocaleLowerCase().includes(filter.place.toLocaleLowerCase().trim());
   node.hidden=!hit;node.style.order=i;
   if(hit){const n=sumObj(a.pk);if(n<=0){drafts++;return;}count++;sum+=n;days.set(a.datum,(days.get(a.datum)||0)+n);}
  });
  const daily=[...days].map(([d,n])=>line(d?dde(d):'Ohne Datum',n)).join('');
  el('dropTotals').innerHTML=line(dropLabel(count,drafts),sum+' Päckchen')+(days.size?'<details '+(days.size<3?'open':'')+'><summary>Tagessummen</summary>'+daily+'</details>':'');
 }
 hist.addEventListener('input',e=>{if(e.target.name){filter[e.target.name]=e.target.value;filterDrops();}});
 el('abglist').addEventListener('change',filterDrops);
 const origDraw=drawAbg;
 drawAbg=function(){origDraw();filterDrops();};
 function clearFilters(){filter={truck:'',place:'',date:''};historyControls();filterDrops();}
 const openBase=openPanel;
 openPanel=function(pid,push){
  if(sheet.open)closeDrop();
  if(pid==='abgaben')clearFilters();
  if(push&&el('v-start').hidden)try{history.replaceState({tab:APP.tab,pid:APP.pid,scroll:SCR.scrollTop,fromRoot:history.state?.fromRoot,back:history.state?.back},'');}catch{}
  openBase(pid,push);
  if(pid==='abgaben')filterDrops();
 };
 window.addEventListener('popstate',()=>{if(sheet.open)closeDrop();});
 function focusDrop(a){
  if(!a)return;
  const card=[...el('abglist').querySelectorAll('.abg')].find(x=>x.dataset.id===a.id);
  if(!card)return;
  CLOPEN['g'+a.id]=true;abgFill(card);card.classList.add('op');clSync(card);card.scrollIntoView({block:'center'});
 }

 function cockpit(){
  const f=fleet(),r=route(trip),n=r.next,openTasks=tasks().filter(t=>!t.done),late=openTasks.filter(t=>t.due&&t.due<today()),u=uList().find(u=>u.von<=today()&&u.bis>today()),v=chkVehs().find(x=>x.k===prefs().veh)||chkVehs()[0],cp=chkProg(v.k);
  const missing=[!(S.start.name||'').trim()&&'Start',!(S.ziel.name||'').trim()&&'Ziel',!S.date&&'Datum'].filter(Boolean);
  const shortcut=(action,label,icon)=>'<button type="button" data-ops="'+action+'">'+ico(icon)+label+'</button>';
  const quick='<div class="mfActions" role="group" aria-label="Schnellaktionen">'+shortcut('drop','Abgabe','gift')+(writable()?shortcut('fuel','Tanken','fuel')+shortcut('cost','Ausgabe','receipt'):'')+shortcut('hub','Mehr','list')+'</div>';
  let cards={route:missing.length?card('go-strecke','Vor der Abfahrt','Strecke vorbereiten','Noch offen · '+missing.join(', ')):card('route',trip?'Rückfahrt':'Nächster Halt',n?.name||'Ziel erreicht',n?dateTime(n.times.find(t=>!Number.isFinite(t.real))?.eta||n.times[0].eta)+' · '+diff(r.shift):'Fahrt abgeschlossen'),
   km:missing.length?card('go-strecke','Entfernung','Strecke unvollständig','Zur Planung'):card('route','Ab letztem Stopp',Math.round(r.remaining)+' km',r.pause?'Pause · '+r.pause.name:'Keine weitere Pause'),
   stock:card('stock','Noch an Bord',f.left.toLocaleString('de-DE')+' Päckchen',f.used+' von '+f.load+' verteilt'),
   tasks:card('tasks','Aufgaben',openTasks.length+' offen',late.length?late.length+' überfällig':tasks().length+' insgesamt'),
   check:card('check','Checklisten',cp.n+' / '+cp.t,v.n),
   hotel:card('go-unterkunft','Heute Nacht',u?.name||u?.ort||'Keine Angabe',u?.bis?'Bis '+dde(u.bis):'Unterkünfte öffnen')};
  if(writable()){
   const dues=beitrSum(bListP());
   cards.dues=card('go-beitraege','Mitfahrerbeiträge',dues.n?eurTxt(dues.open)+' offen':'Beiträge prüfen',dues.n?dues.paid+' von '+dues.n+' bezahlt':'Tour und Personen prüfen');
   cards.billing=billCard(card,schedule);
  }
  const visible=writable()?Object.keys(cards).filter(k=>!prefs().hide?.includes(k)):['stock'];
  const main=visible.includes('route')?'route':visible.includes('stock')?'stock':visible[0],rest=['route','dues','stock','tasks','km','check','hotel','billing'].filter(k=>k!==main&&visible.includes(k));
  return '<div class="ophero"><small>'+E(tourLabel()||'WPK · Unterwegs')+'</small>'+heroStatus()+'</div>'+
    (main?'<div class="mfLead">'+cards[main].replace('</button>','<b>'+(main==='route'?(missing.length?'Strecke planen':'Route ansehen'):main==='stock'?'Ladung ansehen':'Details ansehen')+ico('chev')+'</b></button>')+'</div>':'')+
    quick+(writable()?pulseToday(r,b,today()):'')+
    (rest.length?'<h2>Schnellzugriff</h2><div class="opgrid">'+rest.map(k=>cards[k]).join('')+'</div>':'')+'<div class="oprow">' +(writable()?b('task','+ Aufgabe')+b('go-laender','Notfallnummern'):'')+(writable()?b('departure','Abfahrtscheck'):'')+b('travel','Unterwegs')+(heroStatus()?'':b('ready','Systemcheck'))+undoButton()+'<a href="datenschutz.html" target="_blank" rel="noreferrer" style="padding:9px;text-decoration:underline">Datenschutz</a>'+'</div>';
 }
 function repaint(){
  resetContext();
  if(!el('v-cockpit').hidden||!home.firstChild){const content=cockpit();if(home._prev!==content){home.innerHTML=content;home._prev=content;}}
  const last=undoButton();
  bar.hidden=!last;
  bar.innerHTML=last?'<div class="oprow">'+last+'</div>':'';
  sync.setAttribute('aria-label','Cockpit öffnen · '+status());
  if(el('opPending'))el('opPending').textContent=status();
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(repaint,120);}
 pulseRefresh=schedule;pulseStyle();let shownDay=today();setInterval(()=>{if(shownDay!==today()){shownDay=today();schedule()}},60000);
 for(const key of ['online','offline','focus'])window.addEventListener(key,schedule);
 new MutationObserver(repaint).observe(el('v-cockpit'),{attributes:true,attributeFilter:['hidden']});
 new MutationObserver(schedule).observe(sync,{childList:true});
 document.addEventListener('input',schedule);
 document.addEventListener('change',schedule);
 let prevStatus='';setInterval(()=>{if(document.visibilityState==='visible')trackDevice()},10000);
 setInterval(()=>{let now=status();if(now!==prevStatus){prevStatus=now;schedule();}},2500);
 function settings(){
  const labels={route:'Nächster Halt',km:'Reststrecke',stock:'Päckchen',tasks:'Aufgaben',check:'Checklisten',hotel:'Unterkunft',dues:'Mitfahrerbeiträge',billing:'Meine Abrechnung'};
  panel('Mein Cockpit anpassen','<form data-opform="prefs">'+select('Mein Fahrzeug','veh',chkVehs().map(v=>opt(v.k,v.n,v.k===prefs().veh)).join(''))+Object.keys(labels).map(k=>'<label class="opcheck"><input type="checkbox" name="'+k+'" '+(!prefs().hide?.includes(k)?'checked':'')+'>'+labels[k]+'</label>').join('')+empty('Auswahl auf diesem Gerät. Alle Funktionen bleiben im Menü verfügbar.')+'<button class="opgreen">Speichern</button></form>');
 }
 async function offline(syncNow=false){
  panel('Systemcheck · Offline-Bereitschaft',empty(syncNow?'Gleiche Daten und Dateien ab …':'Prüfe dieses Gerät …')+'<div id="opResults"></div>');
  const target=el('opResults'),tests=[],started=performance.now();
  let persistent=null,estimate={},files;
  try{persistent=await navigator.storage?.persisted?.();estimate=await navigator.storage?.estimate?.()||{}}catch{}
  try{files=await (syncNow?deviceSynchronize():verifyDevice())}catch{files={missing:1,total:0,bytes:0,photos:0,receipts:0};deviceFailed=true}
  const missing=await shellCheck(),service=!!navigator.serviceWorker?.controller;
  tests.push(['Offline-Dienst aktiv',service]);
  tests.push(['App-Dateien · '+(DEVICE_CORE.length-missing.length)+' / '+DEVICE_CORE.length,!missing.length]);
  tests.push(['Planung und Päckchen gespeichert',deviceSaved()]);
  if(writable())tests.push(['Abrechnung lokal gespeichert',billSaved()]);
  tests.push(['Anhänge · '+files.receipts+' Belege · '+files.photos+' Fotos',!files.missing&&files.signature===deviceSignature()]);
  const localOK=tests.every(t=>t[1]);
  tests.push(['Route mit Start und Ziel',!!(S.start.name&&S.ziel.name&&sched().total>0)]);
  if(C.konvoi){
   tests.push(['Keine offenen Änderungen',pending()===0&&!files.notUploaded&&!AS.busy&&!deviceReadErrors.size]);
   if(navigator.onLine!==false)tests.push(['Abgleich bestätigt',!C.offlineSid&&C.state==='ok'&&!C.readFailed&&!!deviceLast]);
  }
  if(!target.isConnected)return;
  target.parentNode.firstChild.remove();
  const nav=performance.getEntriesByType?.('navigation')?.[0],format=n=>n==null?'unbekannt':n?kb(n):'0 KB';
  const details=(storageWarning(estimate)?empty('Wenig Gerätespeicher. Bitte Platz schaffen und erneut prüfen.'):'')+line('Daten auf diesem Gerät',localOK?'Offline lesbar':'Unvollständig')+line('Verbindung',navigator.onLine===false?'Offline · kein Live-Abgleich':C.readFailed?'Abgleich fehlgeschlagen':'Netz erkannt')+line('Status',status())+line('Letzter Serververgleich',deviceLast&&C.konvoi?new Date(deviceLast).toLocaleString('de-DE'):'–')+
   line('Lokale Anhänge',format(files.bytes))+line('Speicher dieser Website',format(estimate.usage)+' / '+format(estimate.quota))+
   line('Dauerhafter Speicher',persistent?'Gewährt':persistent===false?'Nicht gewährt':'Nicht messbar')+
   line('Startzeit',nav?.loadEventEnd?Math.round(nav.loadEventEnd)+' ms':'Nicht messbar')+
   line('Prüfdauer',Math.round(performance.now()-started)+' ms');
  ready=tests;target.innerHTML='<h3>'+(tests.every(t=>t[1])?'Grundfunktionen bereit':'Bitte vor Abfahrt prüfen')+'</h3>'+tests.map(t=>line(t[0],t[1]?'✓ OK':'Prüfen')).join('')+
   (files.missing?empty(files.changed?'Daten wurden geändert. Prüfung wiederholen.':files.missing+' Dateien nicht dauerhaft lesbar. Speicherplatz und Verbindung prüfen, dann erneut abgleichen.'):'')+
   (missing.length?empty('Fehlende App-Dateien · '+missing.join(', ')):'')+'<h3>Dieses Gerät</h3>'+details+
   empty('Einmal online in diesem Browser oder der installierten App abgleichen. Nur hier gespeicherte Daten sind offline verfügbar. Externe Karten, Navigation, Übersetzungsdienste, neue Sprachpakete und Live-Kurse können Internet erfordern. Browserdaten nicht löschen.')+
   b('ready','Erneut prüfen')+b('syncinfo','Abgleich und Geräte')+(C.konvoi&&navigator.onLine!==false?b('sync','Jetzt abgleichen'):'')+(!persistent&&navigator.storage?.persist?b('persist','Speicher schützen'):'');
 }
 function showTasks(){
  const done=tasks().filter(t=>t.done).length;
  panel('Aufgaben',b('task','+ Aufgabe','opgreen')+b('check','Fahrzeug-Checklisten')+line('Erledigt',done+' / '+tasks().length)+'<progress max="'+(tasks().length||1)+'" value="'+done+'"></progress>'+
   (tasks().length?[...tasks()].sort((a,z)=>Number(a.done)-Number(z.done)||(a.due||'9999').localeCompare(z.due||'9999')).map(t=>'<section class="opitem"><strong>'+E(t.title)+'</strong>'+empty([t.who||'Nicht zugewiesen',t.due?dde(t.due):'',!t.done&&t.due&&t.due<today()?'Überfällig':'',t.daily?'Täglich':''].filter(Boolean).join(' · '))+b('done:'+t.id,t.done?'Wieder öffnen':'Erledigen')+b('edit:'+t.id,'Bearbeiten')+'</section>').join(''):empty('Noch keine Aufgaben. Lege eine Aufgabe an oder öffne die Fahrzeug-Checklisten.'))+undoButton());
 }
 function editTask(id){
  const t=tasks().find(t=>t.id===id)||{};
  panel(id?'Aufgabe bearbeiten':'Neue Aufgabe','<form data-opform="task">'+field('Aufgabe','title','text',t.title,'required maxlength="120"')+field('Verantwortlich','who','text',t.who??MYNAME,'maxlength="70"')+field('Fällig','due','date',t.due??entryDate())+'<label class="opcheck"><input type="checkbox" name="daily" '+(t.daily?'checked':'')+'>Täglich wiederholen</label><input type="hidden" name="id" value="'+E(id)+'"><button class="opgreen">Speichern</button>'+(id?b('remove:'+id,'Löschen'):'')+'</form>');
 }
 function stock(){
  const f=fleet(),options=f.rows.map(r=>opt(r.k,r.name+' · '+r.left,false)).join('');
  panel('Päckchenbestand',line('Geladen',f.load)+line('Verteilt',f.used)+line('Rest',f.left)+(f.loose?line('Ohne Zuordnung',f.loose):'')+
   f.rows.map(r=>'<section class="opitem">'+line(r.name,r.left+' übrig')+empty(r.load+' geladen · '+r.used+' verteilt · Saldo Umladungen '+r.net)+'</section>').join('')+
   alerts().filter(x=>['abgaben','ladeplan'].includes(x[1])).map(x=>empty('⚠ '+x[0])).join('')+b('give','+ Abgabe','opgreen')+b('go-ladeplan','Ladeplan')+b('go-abgaben','Abgaben')+
   (f.rows.length>1&&writable()?'<form data-opform="move"><h3>Umladung erfassen</h3>'+empty('Stückzahl je Lkw. Der ursprüngliche Beladeplan mit Stellplätzen bleibt erhalten.')+select('Von','from',options)+select('Nach','to',opt('','Lkw wählen',true)+options)+field('Päckchen','n','number','','min="1" step="1" required')+'<button class="opgreen">Umladen</button></form>':'')+
   (S.umladen||[]).map(m=>line((f.rows.find(r=>r.k===m.from)?.name||m.from)+' → '+(f.rows.find(r=>r.k===m.to)?.name||m.to),m.n+' · '+dde(m.date))).join('')+undoButton());
 }
 function times(){
  if(!rueckOn())trip=false;
  const r=route();
  panel('Soll und Ist', (rueckOn()?b('trip',trip?'Zur Hinfahrt':'Zur Rückfahrt'):'')+line(trip?'Rückfahrt':'Hinfahrt',diff(r.shift))+line('Zielprognose',dateTime(r.end.times[0].eta))+empty('Alle Zeiten gelten in der Gerätezeitzone. Die letzte Abweichung verschiebt die Prognose der folgenden Stopps.')+
   r.points.map((p,i)=>'<section class="opitem"><strong>'+E(p.name)+'</strong>'+p.times.map(t=>line(t.type==='arr'?'Ankunft':'Abfahrt',dateTime(t.plan))+line(isFinite(t.real)?'Ist':'Prognose',dateTime(t.eta)+' · '+diff(t.delta))+(writable()?b('time:'+i+':'+t.type,isFinite(t.real)?'Korrigieren':'Zeit erfassen'):'')).join('')+'</section>').join('')+undoButton());
 }
 function editTime(index,type){
  const p=route().points[index],v=p.times.find(t=>t.type===type);
  panel(p.name,'<form data-opform="time">'+field(type==='arr'?'Ankunft':'Abfahrt','real','datetime-local',localTime(v.real||Date.now()),'required')+'<input type="hidden" name="key" value="'+E(p.key)+'"><input type="hidden" name="type" value="'+type+'"><button class="opgreen">Speichern</button>'+b('route','Zurück')+'</form>');
 }


 let stageBusy=false;
 async function departure(){
  if(!writable())return;
  panel('Abfahrtscheck',empty('Prüfe Planung und Offline-Dateien …')+'<div id="departureResult"></div>');
  const host=el('departureResult');
  try{
   const files=await verifyDevice(),missing=await shellCheck(),rows=departureRows(fleet(),alerts());
   if(!host.isConnected||!writable())return;
   const safe=!!navigator.serviceWorker?.controller&&!missing.length&&!files.missing&&files.signature===deviceSignature()&&deviceSaved()&&billSaved();
   rows.push({title:'Offline auf diesem Gerät',cmd:'ready',ok:safe,detail:safe?'Dateien und Daten lokal gelesen':'Systemcheck öffnen'});
   if(C.konvoi)rows.push({title:'Gemeinsame Mappe',cmd:'syncinfo',ok:!!deviceLast&&!C.readFailed&&!syncDetails().length&&!C.offlineSid&&navigator.onLine,detail:syncDetails().length+' offene Bereiche · Geräte prüfen'});
   try{if(storageWarning(await navigator.storage?.estimate?.()))rows.push({title:'Speicherplatz knapp',detail:'Gerätespeicher prüfen',cmd:'ready',ok:false})}catch{}
   const passed=rows.filter(r=>r.ok).length;
   host.innerHTML='<h3>'+passed+' von '+rows.length+' Prüfungen erfüllt</h3><progress style="width:100%" value="'+passed+'" max="'+rows.length+'"></progress>'+empty('Offene Punkte zuerst. Antippen zum Bearbeiten. Zimmer und Beiträge werden bei vorhandenen Einträgen geprüft.')+
    rows.sort((a,b)=>Number(a.ok)-Number(b.ok)).map(r=>'<button type="button" class="opitem" style="width:100%;text-align:left;white-space:normal;margin-bottom:6px" data-ops="'+r.cmd+'">'+(r.ok?'✓ ':'Prüfen · ')+E(r.title)+' · '+E(r.detail)+'</button>').join('')+
    '<div class="oprow">'+b('package','Reisepaket')+b('vault','Datensicherung')+b('departure','Erneut prüfen')+'</div>';
  }catch{host.textContent='Prüfung nicht vollständig möglich. Bitte Systemcheck öffnen.'}
 }
 async function syncInfo(){
  const changes=syncDetails(),others=otherDevices();
  panel('Abgleich und Geräte',line('Dieses Gerät',status())+line('Letzter Vergleich',deviceLast?new Date(deviceLast).toLocaleString('de-DE'):'–')+
   '<h3>Ausstehend</h3>'+(changes.map(([k,n])=>line(k,n)).join('')||empty('Keine vorgemerkten Übertragungen.'))+
   '<h3>Weitere aktive Geräte</h3>'+(others.map(([name,t])=>line(name,t)).join('')||empty('Keine weiteren Geräte sichtbar.'))+
   empty('Nur aktuell verbundene Sitzungen. Uhrzeiten stammen vom jeweiligen Gerät. Ein Serververgleich bestätigt nicht die Vollständigkeit des Offline-Speichers.')+
   '<div id="freeSpace"></div><div class="oprow">'+b('ready','Systemcheck')+b('syncinfo','Aktualisieren')+(C.konvoi?b('sync','Jetzt abgleichen'):'')+'</div>');
  const area=el('freeSpace');
  try{const size=await navigator.storage?.estimate?.();if(storageWarning(size))area.textContent='Wenig Speicherplatz. Vor der Abfahrt Speicher freigeben und Offline-Check wiederholen.'}catch{}
 }
 function stageForm(kind){
  if(!writable())return;
  const pack=kind==='package',restore=kind==='restore';
  panel(pack?'Offline-Reisepaket':restore?'Sicherung wiederherstellen':'Verschlüsselte Sicherung',
   (pack?empty('Interne ZIP-Datei mit Roadbook, Fahrplan, Kontakten, Fahrzeugen, Unterkünften und Ladeplan. Länderinfos und Sprachhilfe je nach Route. Entpacken und Start.html öffnen. Externe Navigation braucht ggf. Internet.')+
    empty('Enthält personenbezogene Daten im Klartext. Nur für Berechtigte aufbewahren.'):
    empty(restore?'Nur im privaten Roadbook. Prüfe zunächst die Datei. Die Wiederherstellung ersetzt nach Bestätigung die lokale Planung, Karten, Abrechnung und Anhänge.':
    'Gespeicherte Planung einschließlich lokaler Mitfahrerliste, gespeicherte Karten, Abrechnung, Belege und Fotos. Ohne offene Importentwürfe, Zugangsschlüssel und Einstellungen.'))+
   '<form id="stageForm">'+(pack?'<label class="opcheck"><input name="pdf" type="checkbox" checked> PDF zusätzlich aufnehmen</label><label class="opcheck"><input required type="checkbox"> Vertrauliches Reisepaket erstellen</label>':
    (restore?'<label>Sicherungsdatei<input required type="file" name="file" accept=".wpk"></label>':'')+
    '<label>Passwort<input type="password" name="secret" autocomplete="new-password" minlength="12" required></label>'+
    (restore?'':'<label>Passwort wiederholen<input type="password" name="repeat" autocomplete="new-password" minlength="12" required></label>')+
    empty('Mindestens 12 Zeichen. Passwort separat verwahren. Ohne Passwort ist keine Wiederherstellung möglich. Wiederherstellung nur im Sicherungsjahr.'))+
   '<button class="opgreen" type="submit">'+(pack?'ZIP erstellen':restore?'Sicherung prüfen':'Verschlüsselt sichern')+'</button></form><div role="status" id="stageStatus"></div>'+
   empty('Exportierte Dateien außerhalb der App werden nicht automatisch zum Jahreswechsel gelöscht. Bitte selbst sicher löschen.')+
   (!pack?b(restore?'vault':'restore',restore?'Zur Sicherung':'Sicherung wiederherstellen'):''));
  const form=el('stageForm'),msg=el('stageStatus'),progress=t=>msg.textContent=t;
  form.onsubmit=async e=>{
   e.preventDefault();e.stopPropagation();if(stageBusy)return;
   stageBusy=true;const submit=form.querySelector('button');submit.disabled=true;
   try{
    vaultAccess();progress('Bitte warten …');
    if(pack){
     const result=await tripPackage(form.elements.pdf.checked,fleet());
     if(form.isConnected&&dialog.open)msg.innerHTML=await saveBlob(result,'WPK-Reisepaket-'+today()+'.zip');
    }else{
     const pw=form.elements.secret.value;
     if(!restore&&pw!==form.elements.repeat.value)throw Error('Passwörter stimmen nicht überein.');
     if(!restore){
      const file=await vaultCreate(pw,progress);
      if(form.isConnected&&dialog.open)msg.innerHTML=await saveBlob(file,'WPK-Sicherung-'+today()+'.wpk');
     }else{
      vaultPrivate();
      const backup=await vaultRead(form.elements.file.files[0],pw,progress),data=backup.data;
      if(!form.isConnected||!dialog.open)return;
      const summary='Geprüft · '+new Date(data.date).toLocaleString('de-DE')+' · '+plural(data.plan.abgaben.length,'Abgabe','Abgaben')+' · '+plural(data.bill.rows.length,'Position','Positionen')+' · '+backup.files.length+' Dateien';
      progress(summary);
      if(!confirm(summary+'\nLokalen Stand ersetzen? Bitte zuvor den aktuellen Stand sichern.'))return;
      dialog.inert=true;
      try{await vaultRestore(backup,progress);location.reload()}finally{dialog.inert=false}
     }
     form.reset();
    }
   }catch(err){progress(err.message||'Vorgang fehlgeschlagen. Speicher und Verbindung prüfen.')}
   finally{stageBusy=false;submit.disabled=false}
  };
 }

 function open(action){
  resetContext();
  const [cmd,id,type]=action.split(':');
  if(!writable()&&['tasks','task','edit','done','remove','time','fuel','cost','prefs'].includes(cmd))return;
  anchorTo=['hub','travel','alerts'].includes(cmd)?opTrigger:null;opTrigger=null;
  if(['find','activity','shortcuts','places'].includes(cmd)){
   if(!writable())return;
   if(cmd==='find')return pulseFind(open);
   if(cmd==='activity')return pulseHistory(open);
   if(cmd==='places')return distOpen();
   return panel('Favoriten und Ansicht','<form data-opform="shortcuts"><label class="opcheck"><input type="checkbox" name="compact" '+(P.compact?'checked':'')+'> Kompaktmodus für alle Seiten</label><h3>Direkt im Cockpit</h3>'+pulseChoices().map(([k,l])=>'<label class="opcheck"><input type="checkbox" name="'+k+'" '+(P.shortcuts?.includes(k)?'checked':'')+'>'+E(l)+'</label>').join('')+'<button class="opgreen">Speichern</button></form>');
  }
  if(cmd==='syncinfo')return syncInfo();
  if(cmd==='departure')return departure();
  if(['vault','restore','package'].includes(cmd))return stageForm(cmd);
  if(cmd==='close'){dialog.close();return;}
  if(cmd==='travel')return panel('Unterwegs','<div class="opgrid">'+APPC.cockpit.items.map(it=>b(it.id==='check'?'check':'go-'+it.id,it.t)).join('')+'</div>');
  if(cmd==='hub')return panel('Mein Cockpit',hubHtml());
  if(cmd==='alerts')return panel('Prüfhinweise',alerts().map(x=>b('go-'+x[1],x[0])).join('')||empty('Keine Auffälligkeiten in den geprüften Feldern.'));
  if(cmd==='undo'){dialog.close();undo();repaint();return;}
  if(cmd==='prefs')return settings();
  if(cmd==='ready')return offline();
  if(cmd==='sync')return offline(true);if(cmd==='persist')return navigator.storage.persist().catch(()=>false).then(()=>offline());
  if(cmd==='stock')return stock();
  if(cmd==='route'){if(!dialog.open)trip=APP.pid==='fahrer'?FM.trip==='rueck':APP.pid==='strecke'?UITRIP:trip;return times();}
  if(cmd==='trip'){trip=!trip;return times();}
  if(cmd==='time')return editTime(id,type);
  if(cmd==='tasks')return showTasks();
  if(cmd==='task'||cmd==='edit')return editTask(id);
  if(cmd==='done'||cmd==='remove'){
   const t=tasks().find(x=>x.id===id);if(!t)return showTasks();
   if(cmd==='remove'){if(!confirm('Diese Aufgabe löschen?'))return;S.aufgaben=tasks().filter(x=>x!==t);}
   else if(t.daily&&t.due){let d=new Date(t.due+'T12:00');d.setDate(d.getDate()+1);t.due=zYmd(d);}
   else t.done=!t.done;
   touch('aufgaben');return showTasks();
  }
  dialog.close();
  if(cmd==='clearDrops'){clearFilters();return;}if(cmd==='home'){el('tab-cockpit').click();return;}
  const go=pid=>openPanel(pid,true);
  if(cmd.startsWith('go-'))return go(cmd.slice(3));
  if(cmd==='check'){chkVeh=prefs().veh||chkVeh;go('check');return;}
  if(cmd==='latest'){go('abgaben');focusDrop(recentDrops().find(a=>sumObj(a.pk)>0));return;}
  if(cmd==='drop'&&lkwList().length&&sumObj(palAll())){
   go('ladeplan');
   const choices=Array.from({length:PL},(_,i)=>i+1).filter(i=>palStats(selL,i).rem>0);
   if(choices.length===1)openDrop(choices[0]);
   else if(choices.length)toast('Stellplatz für die Abgabe auswählen.');
   else toast('Anderen Lkw oder Stellplatz auswählen.');
   return;
  }
  if(cmd==='give'||cmd==='drop'){
   go('abgaben');const veh=fzRows().find(x=>x.t==='lkw'&&vehKey(x)===prefs().veh);
   const current=route(),stop=current.points.findLast(p=>p.times.some(t=>Number.isFinite(t.real)));
   const a={id:rid(),updated:Date.now(),ort:(stop&&stop!==current.points[0]?stop.name:current.points[1]?.name)||S.ziel.name||'',datum:entryDate(),pk:{},von:C.user?meTag():'',lkw:veh?lkwKey(veh):''};
   if(a.ort==='Start'||a.ort==='Ziel')a.ort=S.ziel.name||'';
   S.abgaben.push(a);touch('abgabe:'+a.id);drawAbg();calcPk();focusDrop(a);return;
  }
  if(cmd==='fuel'){
   go('tank');const v=fzRows().find(x=>vehKey(x)===prefs().veh);if(v)tkSel=tkKeyOf(v);tkAll=false;drawTank();fabDo('#tkadd');return;
  }
  if(cmd==='cost'){go('auslagen');drawAbr();fabDo('#ab-add');}
 }
 document.addEventListener('click',e=>{const a=e.target.closest('[data-ops]');if(!a)return;e.preventDefault();e.stopPropagation();opTrigger=dialog.contains(a)?null:a;open(a.dataset.ops);},true);
 function error(msg){let node=el('opError');if(!node){node=document.createElement('p');node.id='opError';node.setAttribute('role','alert');dialog.querySelector('form').append(node);}node.textContent=msg;node.scrollIntoView({block:'nearest'});}
 dialog.addEventListener('submit',e=>{
  e.preventDefault();if(!writable())return;
  const form=e.target,d=Object.fromEntries(new FormData(form));
  switch(form.dataset.opform){
   case 'shortcuts':P.shortcuts=pulseChoices().filter(([k])=>d[k]).map(([k])=>k);P.compact=!!d.compact;savePrefs();pulseStyle();dialog.close();repaint();break;
   case 'prefs':
    prefs().veh=d.veh;prefs().hide=['route','dues','km','stock','tasks','check','hotel','billing'].filter(k=>!d[k]);savePrefs();dialog.close();repaint();break;
   case 'task':{
    if(!d.title.trim()||d.daily&&!d.due)return error('Titel und bei Wiederholung ein Datum angeben.');
    const a=tasks(),t=d.id?a.find(t=>t.id===d.id):{id:rid(),done:false};
    if(!t)return error('Aufgabe wurde zwischenzeitlich gelöscht.');
    Object.assign(t,{title:d.title.trim(),who:d.who.trim(),due:d.due,daily:!!d.daily});if(!d.id)a.push(t);
    S.aufgaben=a;touch('aufgaben');showTasks();break;
   }
   case 'move':{
    const rows=fleet().rows,n=Number(d.n),source=rows.find(r=>r.k===d.from);
    if(!source||d.from===d.to||!rows.some(r=>r.k===d.to)||!Number.isSafeInteger(n)||n<=0||n>source.left)return error('Zwei verschiedene Lkw und eine verfügbare Stückzahl wählen.');
    (S.umladen||(S.umladen=[])).push({id:rid(),from:d.from,to:d.to,n,date:entryDate()});touch('umladen');stock();break;
   }
   case 'time':{
    if(!route().points.some(p=>p.key===d.key&&p.times.some(t=>t.type===d.type))||!Number.isFinite(Date.parse(d.real)))return error('Station oder Zeit prüfen.');
    const old=S.zeitbuch;S.zeitbuch={...old,[d.key]:{...old?.[d.key],[d.type]:new Date(d.real).toISOString()}};
    if(route().bad){S.zeitbuch=old;return error('Die Zeit passt nicht zur Reihenfolge der Stopps.');}
    touch('zeitbuch');times();break;
   }
  }
 });
 drawLadeplan();historyControls();filterDrops();dashRefresh();repaint();
})();


async function receiptJpeg(o){
 if(!o.mime||o.mime==='image/jpeg')return new Uint8Array(o.data);
 const l=await bImg(new Blob([o.data],{type:o.mime}));
 try{return new Uint8Array(await (await cvJpg(cvDraw(l.im,1800),.9)).arrayBuffer())}finally{URL.revokeObjectURL(l.u)}
}


function riTranslate(text){
 const terms=[[/общо|укупно|ukupno|σύνολο|συνολο|totali|de plată|fizetendő|вкупно|разом/iu,'Gesamtbetrag'],[/дизел|dizel|motorină|πετρέλαιο/iu,'Diesel'],[/гориво|karburant|gorivo|carburant/iu,'Kraftstoff'],[/путарина|putarina|διόδια|cestarina|taksë rrugore/iu,'Maut'],[/ддс|пдв|tva|tvsh|φπα|áfa|pdv/iu,'Mehrwertsteuer'],[/хотел|ξενοδοχείο|cazare/iu,'Übernachtung'],[/ресто|kusur|ρέστα/iu,'Rückgeld'],[/фактура|fatura|faturë|factura|τιμολόγιο/iu,'Rechnung'],[/плащане|plaćanje|pagesë|πληρωμή/iu,'Zahlung'],[/бензин|benzinë|βενζίνη/iu,'Benzin'],[/датум|дата|ημερομηνία/iu,'Datum']];
 return terms.map(([re,de])=>{const word=text.match(re)?.[0];return word?word+' → '+de:''}).filter(Boolean).join(' · ');
}
const riRequests=new Map();
async function riReference(date,cur){
 if(!/^\d{4}-\d\d-\d\d$/.test(date)||!ABR_CUR.some(c=>c[0]===cur&&c[1]==='')||date>new Date().toISOString().slice(0,10))return;
 const key='wpk-fx2-'+date+'-'+cur;
 try{const c=JSON.parse(localStorage.getItem(key));if(c?.date===date&&c.quote===cur&&c.base==='EUR'&&Number.isFinite(c.rate)&&c.rate>0)return c}catch{}
 if(!riRequests.has(key))riRequests.set(key,(async()=>{
  const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),9000);
  try{
   const res=await fetch('https://api.frankfurter.dev/v2/rates?base=EUR&quotes='+cur+'&date='+date,{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)return;
   const r=(await res.json())[0];
   if(r?.base!=='EUR'||r.quote!==cur||!Number.isFinite(r.rate)||r.rate<=0||r.date!==date)return;
   try{localStorage.setItem(key,JSON.stringify(r))}catch{}return r;
  }catch{}finally{clearTimeout(timeout);riRequests.delete(key)}
 })());
 return riRequests.get(key);
}
function riClean(cv){
 const w=cv.width,h=cv.height,c=cv.getContext('2d'),im=c.getImageData(0,0,w,h),a=im.data;
 let l=w,r=0,t=h,b=0,pts=[],step=Math.max(2,Math.floor(Math.max(w,h)/460));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const p=(y*w+x)*4,v=.299*a[p]+.587*a[p+1]+.114*a[p+2];
  a[p]=a[p+1]=a[p+2]=(v-153)*1.65+155;
  if(v<135&&x%step===0&&y%step===0){pts.push([x,y]);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 }
 let best=0,angle=0;
 for(let deg=-6;deg<=6;deg+=.5){
  const k=Math.tan(deg*Math.PI/180),bins=new Uint32Array(2*h+2*w),stride=Math.max(1,Math.floor(pts.length/18000));let score=0;
  for(let i=0;i<pts.length;i+=stride){const [x,y]=pts[i];score+=++bins[Math.floor((y-k*x+w)/step)]}
  if(score>best){best=score;angle=deg}
 }
 if(r-l<w*.35||b-t<h*.25){l=t=0;r=w;b=h}
 const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;tmp.getContext('2d').putImageData(im,0,0);
 return rotation=>{
  const out=document.createElement('canvas'),s=out.getContext('2d'),rad=(rotation-angle)*Math.PI/180,C=Math.abs(Math.cos(rad)),S=Math.abs(Math.sin(rad));
  out.width=Math.ceil(C*(r-l)+S*(b-t)+70);out.height=Math.ceil(S*(r-l)+C*(b-t)+70);
  s.fillStyle='#fff';s.fillRect(0,0,out.width,out.height);s.translate(out.width/2,out.height/2);s.rotate(rad);s.drawImage(tmp,-(l+r)/2,-(t+b)/2);return out;
 };
}
function riReorder(renumber){
 if(!ab.rows.length||C.konvoi&&C.role==='helfer')return;
 if(renumber&&!confirm('Alle Belegnummern in der aktuellen Reihenfolge ab 1 neu vergeben?'))return;
 const rows=ab.rows.slice();if(!renumber)rows.sort((a,b)=>(a.datum||'9999').localeCompare(b.datum||'9999'));
 const now=Date.now();rows.forEach((r,i)=>{if(renumber)r.beleg=i+1;else r.t=now+i});
 ab.rows=rows;abSave();drawAbr();toast(renumber?'Belegnummern aktualisiert':'Nach Datum sortiert · Nummern unverändert');
}

$('abr').addEventListener('input',async e=>{
 const input=e.target,row=input.closest('[data-arow]'),field=input.dataset.rf;
 if(!row||!['datum','cur','kurs','beleg'].includes(field))return;
 const r=ab.rows.find(x=>x.id===row.dataset.arow);if(!r)return;
 if(field==='beleg'){
  const n=ab.belege.filter(x=>x.pos===r.id).length;
  row.querySelector('.stk').textContent='Position '+(ab.rows.indexOf(r)+1)+' · Nr. '+(r.beleg||'–')+(n?' · '+n+' Beleg(e)':' · Beleg fehlt');return
 }
 const rate=row.querySelector('[data-rf="kurs"]'),note=row.querySelector('[data-rate-note]');
 const cur=curOf(r),date=r.datum;
 if(field==='kurs'||field==='cur'||r.rateSource&&field==='datum'){
  if(field==='datum'){rate.value='';r.kurs='';row.querySelector('[data-eur]').textContent='–';abSum()}
  delete r.rateSource;note.textContent='';abSave();
 }
 if(field==='kurs'||rate.value||!date||cur==='EUR')return;
 const values=new Set(ab.rows.filter(t=>t!==r&&curOf(t)===cur&&t.datum===date&&moneyNumber(t.kurs)>0).map(t=>moneyNumber(t.kurs)));
 if(values.size>1){note.textContent='Verschiedene Tageskurse · bitte manuell prüfen';return}
 const source=values.size?'Abrechnung':'Frankfurter',result=values.size?{rate:[...values][0]}:await riReference(date,cur);
 if(!row.isConnected||!ab.rows.includes(r)||curOf(r)!==cur||r.datum!==date||rate.value)return;
 if(!result){note.textContent='Kurs manuell ergänzen';return}
 r.kurs=result.rate;rate.value=r.kurs;r.rateSource=source+' · '+date;note.textContent=r.rateSource+' · bitte prüfen';
 row.querySelector('[data-eur]').textContent=eurf(abEur(r));abSave();abSum();
});

function riPositions(host){
 const cards=host.querySelectorAll('.bcard[data-bid]');
 for(const card of cards){
  card.draggable=true;card.title='Auf eine Position ziehen';
  card.ondragstart=e=>{e.dataTransfer.setData('application/x-wpk-receipt',card.dataset.bid);e.dataTransfer.effectAllowed='move'};
 }
 const rows=host.querySelectorAll('[data-arow]');
 for(const row of rows){
  const hd=row.querySelector('.abph');hd.tabIndex=0;hd.setAttribute('role','button');hd.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();hd.click()}};
  row.ondragover=e=>{if(Array.from(e.dataTransfer.types).includes('application/x-wpk-receipt')){e.preventDefault();row.style.outline='2px solid #13826a'}};
  row.ondragleave=()=>row.style.outline='';
  row.ondrop=e=>{
   row.style.outline='';const b=ab.belege.find(x=>x.id===e.dataTransfer.getData('application/x-wpk-receipt'));
   if(!b||C.konvoi&&C.role==='helfer'||!ab.rows.some(r=>r.id===row.dataset.arow))return;
   e.preventDefault();b.pos=row.dataset.arow;abSave();drawAbr();toast('Beleg zugeordnet');
  };
 }
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-ri-sort]'))riReorder(false);
 if(e.target.closest('[data-ri-number]'))riReorder(true);
});


function learnedReceipt(x){
 const key=receiptHints(x,'').shop;
 if(!key||key.length<3||/^(hotel|restaurant|invoice|tankstelle|receipt|rechnung|supermarket|market|diesel)$/.test(key))return null;
 const matches=new Set(ab.belege.filter(b=>b.hints?.shop===key&&b.pos).map(b=>b.pos));
 const kinds=[...new Set(ab.rows.filter(r=>matches.has(r.id)&&ABR_ART.slice(1).includes(r.art)&&r.art!=='Sonstiges').map(r=>r.art))];
 if(!kinds.length)return null;
 const fuel=/omv|shell|mol$|lukoil|petrol|gasstation|tankstelle|benzin|nispetrol|gazprom|eurooil|circlek|^bp$/.test(key)||kinds.some(k=>['Diesel','Benzin','AdBlue'].includes(k));
 const known=x.kind!=='Sonstiges';
 if(kinds.length>1||known&&kinds[0]!==x.kind)return {warn:true,note:'Bisherige Zuordnung · '+kinds.join(', ')+'. Kategorie am Beleg prüfen.'};
 return {kind:kinds[0],warn:fuel,note:'Aus bestätigten Belegen · '+kinds[0]+(fuel?' · Kraftstoff, AdBlue oder Einkauf prüfen.':'')};
}
function billCard(card,schedule){
 const rows=ab.rows||[],files=ab.belege||[],ids=new Set(rows.map(r=>r.id)),linked=new Set(files.map(b=>b.pos));
 const missing=rows.filter(r=>!linked.has(r.id)).length,loose=files.filter(b=>!ids.has(b.pos)).length;
 const invalid=rows.filter(r=>abEur(r)==null).length,amount=rows.reduce((v,r)=>v+(abEur(r)??0),0);
 const key='ri:'+receiptScope();
 if(billCard.key!==key){
  billCard.key=key;billCard.pending=0;
  bGetLocal(key).then(draft=>{if(key===billCard.key){billCard.pending=draft?.records?.length||0;schedule()}}).catch(()=>{});
 }
 const pending=$('rbImport')?.draftCount?.(key)??billCard.pending;
 const detail=[plural(rows.length,'Position','Positionen'),plural(files.length,'Beleg','Belege'),missing?missing+' ohne Beleg':'',loose?loose+' nicht zugeordnet':'',pending?pending+' im Entwurf prüfen':'',invalid?invalid+' Beträge prüfen':''].filter(Boolean);
 return card('go-auslagen','Meine Abrechnung',invalid?'Summe offen':eurf(amount)+' Ausgaben',detail.join(' · ')+' · Abrechnung öffnen');
}

function receiptHints(x,text){
 const norm=s=>String(s||'').toLowerCase().replace(/[^\p{L}\d]/gu,'');
 return {date:x.date,value:x.value,cur:x.cur,shop:norm(x.merchant).slice(0,70),ref:norm(x.ref),time:text.match(/\b\d\d?:\d\d\b/)?.[0]||'',words:[...new Set(text.toLowerCase().match(/[\p{L}\d]{3,}/gu)||[])].slice(0,60)}
}
function receiptSimilar(a,b){
 if(!a||!b)return false;
 const equal=k=>!!a[k]&&a[k]===b[k],day=equal('date'),sum=equal('value')&&equal('cur'),shop=equal('shop');
 const common=a.words.filter(w=>b.words.includes(w)).length;
 return (equal('ref')&&(day||sum||shop))||(day&&sum)||(day&&shop&&equal('time'))||(common>=6&&common/Math.max(a.words.length,b.words.length)>=.8&&(sum||day));
}
function receiptAudit(){
 const problems=[],put=(message,id='',file=false)=>problems.push({message,id,file});
 const used=new Set(ab.rows.map(r=>Number(r.beleg)).filter(v=>Number.isSafeInteger(v)&&v>0));let prev=0;for(const n of [...used].sort((a,b)=>a-b)){if(n>prev+1)put('Nummernlücke · '+(prev+1)+(n>prev+2?' bis '+(n-1):''),ab.rows.find(r=>+r.beleg===n)?.id);prev=n}
 if(!ab.name?.trim())put('Name fehlt');
 if(!ab.iban?.trim())put('IBAN fehlt');
 else if(!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(ab.iban.replace(/\s/g,'').toUpperCase()))put('IBAN-Format prüfen');
 ab.rows.forEach((r,i)=>{
  const warn=t=>put('Pos. '+(i+1)+' · '+t,r.id);
  if(!Number.isFinite(moneyNumber(r.betrag))||!String(r.betrag??'').trim())warn('Betrag fehlt oder ist ungültig');
  if(!(moneyNumber(r.kurs)>0))warn('Wechselkurs fehlt oder ist ungültig');
  if(fuelType(r.art)&&!r.payment)warn('Zahlungsart offen · zählt zur Erstattung');if(!r.datum)warn('Datum fehlt');
  if(!r.art)warn('Ausgabenart fehlt');
  if(!+r.beleg)warn('Belegnummer fehlt');
  const same=ab.rows.slice(0,i).findIndex(t=>+r.beleg&&+t.beleg===+r.beleg);
  if(same>=0)warn('Gleiche Belegnummer wie Pos. '+(same+1));
  const other=ab.rows.slice(0,i).findIndex(t=>r.datum&&r.datum===t.datum&&curOf(r)===curOf(t)&&moneyNumber(r.betrag)===moneyNumber(t.betrag));
  if(other>=0)warn('Mögliche Doppelabrechnung mit Pos. '+(other+1));
  if(!ab.belege.some(b=>b.pos===r.id))warn('Beleg fehlt');
 });
 ab.belege.forEach((b,i)=>{
  if(!ab.rows.some(r=>r.id===b.pos))put(b.name+' · ohne Zuordnung',b.id,true);
  const t=ab.belege.slice(0,i).find(v=>b.sha256&&b.sha256===v.sha256||receiptSimilar(b.hints,v.hints));
  if(t)put(b.name+' · mögliches Duplikat von '+t.name,b.id,true);
 });
 return problems;
}
async function receiptCheck(format){
 const issues=receiptAudit(),bad=billError()||(!fuelConsistent()?'Tankverknüpfungen prüfen.':'');
 if(format&&!issues.length&&!bad)return;
 const d=document.createElement('dialog');d.style.cssText='margin:auto;border:none;border-radius:16px;width:min(92vw,570px);max-height:82dvh;overflow:auto;padding:20px';
 d.innerHTML='<h2>Abrechnungsprüfung</h2><p>'+plural(ab.rows.length,'Position','Positionen')+' · '+plural(ab.belege.length,'Beleg','Belege')+' · '+plural(issues.length,'Hinweis','Hinweise')+'</p>'+issues.map((p,i)=>'<button style="text-align:left;width:100%;margin-bottom:5px" data-jump="'+i+'">'+esc(p.message)+' →</button>').join('')+(bad?'<p>'+esc(bad)+'</p>':'')+'<div class="row"><button id="riBack">Schließen</button>'+(format&&!bad?'<button class="primary" id="riGo">Trotzdem als '+format+' exportieren</button>':'')+'</div>';
 document.body.append(d);d.showModal();
 const ok=await new Promise(resolve=>{
  d.oncancel=e=>{e.preventDefault();resolve(false)};
  d.onclick=e=>{
   if(e.target.id==='riGo')return resolve(true);
   const p=issues[e.target.dataset.jump];
   if(p){openPanel('auslagen',true);setTimeout(()=>{
    const target=p.id?[...document.querySelectorAll(p.file?'#abr .bcard':'#abr [data-arow]')].find(t=>(p.file?t.dataset.bid:t.dataset.arow)===p.id):$(p.message.includes('IBAN')?'ab-iban':'ab-name');
    if(target){if(target.matches('[data-arow].cl:not(.op)'))target.querySelector('.abph').click();for(let el=target;el;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;target.scrollIntoView({block:'center'});target.animate?.([{outline:'3px solid orange'},{outline:'3px solid transparent'}],2500)}
   },180)}
   if(p||e.target.id==='riBack')resolve(false)
  }
 });d.close();d.remove();if(format&&!ok)throw Error('Export abgebrochen.');
}
function purgeReceiptDrafts(){billCard.key=null;
 $('rbImport')?.stopImport?.();
 return bTx('readwrite',st=>{const c=st.openCursor(IDBKeyRange.bound('ri:','ri:\uffff'));c.onsuccess=()=>{const v=c.result;if(v){v.delete();v.continue()}}}).catch(()=>{})
}

var receiptLast;
function receiptBar(){
 const missing=ab.rows.filter(r=>!ab.belege.some(b=>b.pos===r.id)).length;
 return '<div class="row"><button type="button" data-ri-audit>Abrechnung prüfen</button><button type="button" data-ri-sort>Nach Datum sortieren</button><button type="button" data-ri-number>Neu nummerieren</button><span class="small">'+plural(missing,'Position','Positionen')+' ohne Beleg</span>'+(receiptLast?.scope===receiptScope()?'<button type="button" data-unbulk>Letzten Import rückgängig machen</button>':'')+'</div>';
}
function receiptScope(){return JSON.stringify([akey(),C.konvoi?.id,C.role,AS.sid,S.tour,regionOf(),new Date().getFullYear()])}
function receiptSave(rows,belege){
 const prev=[ab.rows,ab.belege];ab.rows=rows;ab.belege=belege;
 if(!abStore()){[ab.rows,ab.belege]=prev;abStore();throw Error('Speicher voll. Bitte weniger Belege auswählen.')}
}
function receiptSignature(b){let {up,mem,...rest}=b;return JSON.stringify(rest)}
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-ri-audit]'))return receiptCheck();
 if(!e.target.closest('[data-bulk],[data-unbulk]')||C.konvoi&&C.role==='helfer')return;
 if(e.target.closest('[data-unbulk]')){
  let u=receiptLast;if(!u||u.scope!==receiptScope()||AS.busy)return toast('Bitte Abgleich abwarten.');
  if(u.rows.some(r=>JSON.stringify(ab.rows.find(t=>t.id===r.id))!==JSON.stringify(r))||u.files.some(b=>{let t=ab.belege.find(t=>t.id===b.id);return !t||receiptSignature(t)!==receiptSignature(b)})||ab.belege.some(b=>u.rows.some(r=>r.id===b.pos)&&!u.files.some(f=>f.id===b.id)))return toast('Import wurde nachträglich geändert. Bitte einzeln prüfen.');
  if(!confirm(u.files.length+' importierte Belege und '+u.rows.length+' neu angelegte Positionen entfernen?'))return;
  if(u.fuelQueue?.some(q=>q.created&&JSON.stringify(fuelLookup(q.row.id)?.row)!==JSON.stringify(q.row)))return toast('Tankung geändert. Bitte einzeln prüfen.');try{saveLinked(ab.rows.filter(r=>!u.rows.some(t=>t.id===r.id)),ab.belege.filter(b=>!u.files.some(t=>t.id===b.id)),u.fuelQueue||[],true)}catch(err){return toast(err.message)}
  receiptLast=null;abMark();drawAbr();for(let b of u.files)await bDel(b.id);return;
 }
 if($('rbImport'))return $('rbImport').resumeImport?.();
 if(!window.ReceiptTools){try{await needLib('receipts')}catch{return toast('Importmodul fehlt. Bitte Offline-Check online wiederholen.')}if($('rbImport'))return}
 const {countries,extract,match,amount}=window.ReceiptTools;
 const d=document.createElement('dialog'),q=s=>d.querySelector(s),opt=(v,t,x)=>'<option value="'+esc(v)+'"'+(v===x?' selected':'')+'>'+esc(t)+'</option>';
 d.id='rbImport';d.setAttribute('aria-labelledby','riTitle');
 d.innerHTML='<style>#rbImport{margin:auto;width:min(760px,96vw);max-height:90dvh;overflow:auto;background:white;color:#183346;border:none;border-radius:16px;padding:16px}#rbImport::backdrop{background:#10273aaa}#rbImport article{border:1px solid #bdcdd5;border-radius:12px;padding:12px;margin:12px 0;overflow-wrap:anywhere}#rbImport .fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:8px}#rbImport label{font-size:14px;display:block;margin:6px 0}#rbImport :is(input:not([type=checkbox]),select){width:100%;min-width:0;color:#163649;background:white;border:1px solid #b5c7ce;border-radius:7px;padding:8px}#rbImport input[type=checkbox]{width:18px;height:18px;vertical-align:middle}#rbImport footer{position:sticky;bottom:-16px;background:white;padding:12px 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap}#rbImport aside{color:#934511;font-size:14px}#rbImport [hidden]{display:none!important}</style>'+
 '<h2 id="riTitle">Belege importieren</h2><p class="small">Erst mit „Übernehmen“ erscheint die Auswahl in der Abrechnung'+(AS.on?' und wird mit dem Team geteilt':'')+'.</p><details class="riInfo"><summary>Erkennung und Wechselkurse</summary><p class="small">Die Erkennung läuft auf diesem Gerät. Sprachpakete und PDF-Werkzeuge werden bei Bedarf online geladen. Frankfurter liefert Referenzkurse nach Datum und Währung. Bitte mit dem Abrechnungskurs vergleichen.</p></details>'+
 '<section><label>Sprache der Belege<select id="riLang"><option value="">Automatisch (mehrsprachig)</option>'+Object.keys(countries).map(k=>opt(k,countries[k][0])).join('')+'</select></label>'+
 '<label><input id="riNew" type="checkbox" checked> Neue Positionen vorschlagen</label><label><input id="riSplit" type="checkbox"> Sammel-PDF trennen · jede Seite einzeln speichern</label>'+
 '<label class="riFiles"><b>Dateien auswählen</b><span>Bilder und PDFs hier ablegen oder antippen · bis 15 MB je Datei</span><input type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf,.pdf"></label></section>'+
 '<p role="status"></p><div id="riList"></div><footer><button id="riCancel">Abbrechen</button><button class="primary" id="riSave" disabled>Übernehmen</button><span aria-live="polite" id="riCount"></span></footer>';
 document.body.append(d);d.showModal();
 const list=q('#riList'),status=q('[role=status]'),save=q('#riSave'),cancel=q('#riCancel'),items=[],urls=[],old=ab,scope=receiptScope(),snapshot=()=>JSON.stringify([ab.rows,ab.belege.map(receiptSignature)]);let initial=snapshot();
 let busy=false,writing=false,worker,seen=new Set(),known=false;
 function close(){billCard.key=null;resume();chip.remove();clearTimeout(timer);document.removeEventListener('visibilitychange',onHide);d.close();d.remove();urls.forEach(u=>URL.revokeObjectURL(u));worker?.terminate();worker=null}

 
 let paused=false,wake,filter='all',background=false,done=0,total=0;
 const bar=document.createElement('div'),chip=document.createElement('button');
 chip.id='riChip';chip.hidden=true;chip.className='primary';document.body.append(chip);
 bar.innerHTML='<div class="row"><progress max="1" value="0"></progress><span id="riProgress"></span><button id="riPause">Pause</button><button id="riHide">Im Hintergrund fortsetzen</button></div><div class="row" id="riFilters"></div>';
 list.before(bar);
 const pause=q('#riPause'),meter=q('progress'),filters=q('#riFilters');
 function resume(){paused=false;pause.textContent='Pause';wake?.();wake=null}
 async function checkpoint(){if(paused)await new Promise(r=>wake=r);if(!d.open)throw Error('Beendet')}
 pause.onclick=()=>{if(paused)resume();else{paused=true;pause.textContent='Fortsetzen'}progress()};
 function showImport(){
  if(!background)return;
  if(scope!==receiptScope()){close();toast('Der Entwurf bleibt in der ursprünglichen Abrechnung.');return}
  background=false;chip.hidden=true;d.close();d.hidden=false;d.showModal();
 }
 d.stopImport=()=>{if(!writing)close()};d.resumeImport=showImport;chip.onclick=showImport;
 q('#riHide').onclick=()=>{if(writing)return;persist();background=true;d.close();d.show();d.hidden=true;chip.hidden=false;progress()};
 function progress(){
  bar.hidden=!busy&&!items.length;pause.hidden=!busy||writing;meter.hidden=!busy;meter.max=total||1;meter.value=done;
  const msg=busy?done+' / '+plural(total,'Datei','Dateien')+(paused?' · Pause nach Arbeitsschritt':''):plural(items.length,'Beleg','Belege');
  q('#riProgress').textContent=msg;chip.textContent='Import · '+msg+' anzeigen';
 }
 progress();
 function euro(i){
  const v=amount(i.get('value').value),k=moneyNumber(i.get('rate').value);
  i.eur.textContent=v!=null&&k>0?' · '+eurf(v/k):'';
 }
 function reference(i){
  const g=i.get,cur=g('cur').value,date=g('date').value,rate=g('rate'),key=date+cur;
  euro(i);
  if(rate.readOnly||i.target.value!=='new'||!date||!cur||rate.value&&!i.remote||i.help.textContent.startsWith('Verschiedene'))return;
  if(i.request===key){if(!rate.value)i.help.textContent=i.unavailable?'Kein Tageskurs verfügbar · manuell eintragen':'Tageskurs wird gesucht …';return}i.unavailable=false;
  i.request=key;
  i.help.textContent='Tageskurs wird gesucht …';
  riReference(date,cur).then(r=>{
   if(!d.open||i.request!==key||g('date').value+g('cur').value!==key||rate.value&&!i.remote||i.help.textContent.startsWith('Verschiedene'))return;
   if(!r){i.unavailable=true;i.help.textContent='Kein Tageskurs verfügbar · manuell eintragen';return}
   i.remote=true;rate.value=String(r.rate);i.help.textContent='Frankfurter · '+date+' · Referenzkurs prüfen';euro(i);queue();renderList();
  });
 }
 function state(i){
  if(i.duplicate)return 'dup';
  if(i.target.value==='new'&&(!i.get('date').value||!i.get('merchant').value.trim()||!(amount(i.get('value').value)>0)||!i.get('cur').value||!(moneyNumber(i.get('rate').value)>0)))return 'missing';
  return (i.safe||i.confirmed)&&i.check.checked?'ok':'review';
 }
 function renderList(){
  progress();
  const labels={all:'Alle',review:'Prüfen',missing:'Unvollständig',dup:'Duplikate',ok:'Bereit'},numbers={all:items.length,review:0,missing:0,dup:0,ok:0};
  for(const i of items){
   if(!i.head)continue;
   const key=state(i);numbers[key]++;i.a.hidden=i.body.hidden&&filter!=='all'&&filter!==key&&!(filter==='review'&&key==='missing');
   const g=i.get;
   i.head.dataset.state=key;
   i.head.textContent=[labels[key],g('date').value,g('merchant').value||i.meta.name,[g('value').value,g('cur').value].join(' '),i.target.value==='new'?'Neu':i.target.value?'Pos. '+(ab.rows.findIndex(r=>r.id===i.target.value)+1):'Offen'].filter(Boolean).join(' · ');
  }
  numbers.review+=numbers.missing;
  filters.innerHTML=Object.keys(labels).map(k=>'<button data-filter="'+k+'" aria-pressed="'+(k===filter)+'">'+labels[k]+' '+numbers[k]+'</button>').join('');
 }
 filters.onclick=e=>{if(e.target.dataset.filter){filter=e.target.dataset.filter;for(const i of items){i.body.hidden=true;i.head.setAttribute('aria-expanded','false')}renderList()}};
 function expand(i){
  if(i?.a.hidden)filter='all';renderList();for(const t of items)if(t.body){t.body.hidden=t!==i;t.head.setAttribute('aria-expanded',String(t===i))}
  renderList();if(!i)return;
  i.a.scrollIntoView({block:'start'});i.preview();
 }
 function decorate(i){
  const a=i.a,head=document.createElement('button'),body=document.createElement('div'),form=document.createElement('div'),view=document.createElement('div');
  const label=a.firstElementChild,top=document.createElement('div');top.className='riTop';label.querySelector('b').hidden=true;i.check.setAttribute('aria-label',i.meta.name);
  top.append(label,head);head.className='riTitle';head.setAttribute('aria-expanded','false');
  while(a.firstChild)form.append(a.firstChild);
  body.hidden=true;body.className='riGrid';body.append(view,form);a.append(top,body);
  i.body=body;i.head=head;i.eur=document.createElement('b');i.help.after(i.eur);
  head.onclick=()=>{if(body.hidden)expand(i);else{body.hidden=true;head.setAttribute('aria-expanded','false');renderList()}};
  const words=document.createElement('p');words.textContent=riTranslate(i.text);words.className='small';form.append(words);
  const title=document.createElement('b');title.textContent=i.meta.name;view.append(title);
  view.insertAdjacentHTML('beforeend','<div class="row"><button data-op="minus">−</button><button data-op="plus">+</button><button data-op="turn">Drehen</button>'+(i.meta.pages>1?'<button data-op="prev">‹</button><span></span><button data-op="next">›</button>':'')+'</div><div class="riImage"></div>');
  const box=view.querySelector('.riImage');let zoom=1,angle=0,page=1,stamp=0;
  i.preview=async()=>{
   const seq=++stamp;
   if(view.querySelector('span'))view.querySelector('span').textContent=page+' / '+i.meta.pages;
   box.textContent='Lade Vorschau …';
   try{
    let cv;
    if(i.meta.pages){
     const pdf=await lpPdfLib(),doc=await pdf.getDocument({data:new Uint8Array(i.data.slice(0)),isEvalSupported:false}).promise;
     try{const p=await doc.getPage(page),v=p.getViewport({scale:1}),viewport=p.getViewport({scale:1500/Math.max(v.width,v.height),rotation:(p.rotate+angle)%360});
     cv=document.createElement('canvas');cv.width=viewport.width;cv.height=viewport.height;await p.render({canvasContext:cv.getContext('2d'),viewport}).promise}finally{await doc.destroy()}
    }else{
     const l=await bImg(new Blob([i.data],{type:i.meta.mime}));const src=cvDraw(l.im,1800);URL.revokeObjectURL(l.u);
     cv=document.createElement('canvas');cv.width=angle%180?src.height:src.width;cv.height=angle%180?src.width:src.height;
     const c=cv.getContext('2d');c.translate(cv.width/2,cv.height/2);c.rotate(angle*Math.PI/180);c.drawImage(src,-src.width/2,-src.height/2);
    }
    if(seq===stamp){cv.style.cssText='max-width:none;width:'+zoom*100+'%;height:auto';box.replaceChildren(cv)}
   }catch{box.textContent='Bitte „Original ansehen“ verwenden.'}
  };
  view.onclick=e=>{const op=e.target.dataset.op;if(!op)return;
   if(op==='plus'||op==='minus'){zoom=Math.max(.5,Math.min(5,zoom+(op==='plus'?.5:-.5)));if(box.querySelector('canvas'))box.querySelector('canvas').style.width=zoom*100+'%';return}
   if(op==='turn')angle=(angle+90)%360;
   if(op==='prev')page=Math.max(1,page-1);if(op==='next')page=Math.min(i.meta.pages,page+1);i.preview()
  };
  const nav=document.createElement('div');nav.className='row';nav.innerHTML='<button data-go="-1">Zurück</button><button data-go="1" class="primary">Bestätigen und weiter</button><button data-go="0">Überspringen</button>';form.append(nav);
  nav.onclick=e=>{
   const go=e.target.dataset.go;if(go==null)return;
   if(go==='1'&&state(i)==='missing'){i.help.textContent='Bitte Pflichtfelder ergänzen';return}
   if(go!=='-1'){i.check.checked=i.confirmed=go==='1';rates();queue()}
   const seq=items.filter(t=>!t.a.hidden),next=seq[seq.indexOf(i)+(go==='-1'?-1:1)];
   count();if(next)expand(next);else{body.hidden=true;head.setAttribute('aria-expanded','false')}
  };
 }

 const draftId='ri:'+scope;d.draftCount=k=>k===draftId?items.length:undefined;
 let timer,serial=Promise.resolve(),restoring=false;
 const notice=document.createElement('p');notice.className='small';q('section').after(notice);
 const fields=['date','value','merchant','cur','kind','ref','rate','country','payment','truck','litres','unit','odometer','clock'];
 function persist(){
  clearTimeout(timer);
  if(!items.length||!d.open||writing||restoring||scope!==receiptScope())return serial;
  const records=items.map(i=>({data:i.data,meta:i.meta,text:i.text,x:i.x,error:i.error,checked:i.check.checked,target:i.target.value,auto:i.auto,remote:i.remote,values:Object.fromEntries(fields.map(k=>[k,i.get(k).value]))}));
  serial=serial.then(()=>d.open?bTx('readwrite',st=>st.put({id:draftId,records,initial})):null).then(()=>{notice.textContent='Entwurf auf diesem Gerät gespeichert.'},()=>{notice.textContent='Entwurf konnte nicht gespeichert werden. Speicher prüfen.';throw Error('Entwurf nicht gespeichert')});
  serial=serial.catch(()=>false);return serial;
 }
 function onHide(){if(document.hidden&&d.open)persist()}
 document.addEventListener('visibilitychange',onHide);
 function queue(){if(!restoring&&d.open){clearTimeout(timer);timer=setTimeout(persist,400)}}
 function rates(){
  const pool=new Map();
  function addRate(date,cur,v){
   const n=Number(String(v).replace(',','.'));if(!date||!cur||!(n>0&&Number.isFinite(n)))return;
   const k=date+cur;if(!pool.has(k))pool.set(k,new Set());pool.get(k).add(n);
  }
  for(const r of ab.rows)addRate(r.datum,curOf(r),r.kurs);
  for(const i of items)if(!i.auto&&!i.remote&&i.target.value==='new'&&i.check.checked)addRate(i.get('date').value,i.get('cur').value,i.get('rate').value);
  for(const i of items){
   const rate=i.get('rate');if(rate.readOnly)continue;
   const options=pool.get(i.get('date').value+i.get('cur').value);
   if(!rate.value||i.auto||i.remote&&options?.size){if(options?.size){i.remote=false;i.request=null;}
    rate.value=options?.size===1?String([...options][0]):'';i.auto=!!rate.value;
   }
   if(i.remote)i.help.textContent='Frankfurter · '+i.get('date').value+' · Referenzkurs prüfen';else i.help.textContent=i.auto?'Tageskurs übernommen · bitte prüfen':options?.size>1?'Verschiedene Kurse · bitte prüfen':'';
  }
  for(const i of items)reference(i);
 }
 function update(e){
  const item=items.find(i=>i.a.contains(e.target));
  if(item&&['rate','cur','date'].includes(e.target.name)){item.request=null;item.remote=false;item.auto=false}
  if(item&&e.target===item.get('date')){item.auto=false;if(!item.get('rate').readOnly)item.get('rate').value=''}
  if(item&&e.target===item.get('cur'))item.auto=false;
  if(item){if(e.target===item.target){item.safe=false;item.confirmed=false}rates();queue();renderList()}
 }
 d.addEventListener('input',update);d.addEventListener('change',update);
 function refresh(){
  for(const i of items){i.safe=false;i.confirmed=false;
   const t=i.target,prev=t.value,m=match(i.x,ab.rows.map(r=>({...r,cur:curOf(r)})));
   t.innerHTML=opt('','Ohne Zuordnung',prev)+opt('new','Neue Position',prev)+ab.rows.map((r,j)=>opt(r.id,(j+1)+' · '+[r.datum,r.bez,r.art,r.betrag,curOf(r)].join(' '),prev)).join('');
   i.a.querySelector('.fields').hidden=t.value!=='new';
   t.parentNode.firstChild.textContent='Neu prüfen · '+(m.suggested.length?'Vorschläge Pos. '+m.suggested.join(', '):'keine eindeutige Position');
   i.check.checked=false;
  }
  initial=snapshot();rates();count();queue();status.textContent='Abrechnung geändert. Vorschläge aktualisiert. Bitte Auswahl erneut bestätigen.';q('#riCount').textContent='Änderung erkannt · Auswahl prüfen';
 }
 const discard=document.createElement('button');discard.textContent='Entwurf löschen';discard.id='riDiscard';discard.hidden=true;q('footer').before(discard);
 discard.onclick=async()=>{if(confirm('Lokalen Importentwurf mit allen Korrekturen löschen?')){clearTimeout(timer);close();await serial;await bDel(draftId)}};
 cancel.textContent='Schließen';cancel.onclick=async()=>{if(!writing){if(busy&&!confirm('Nur fertig erkannte Belege werden gespeichert. Verarbeitung stoppen?'))return;const result=await persist();if(result!==false||confirm('Speichern fehlgeschlagen. Trotzdem schließen?'))close()}};
 d.oncancel=e=>{e.preventDefault();cancel.onclick()};
 const hash=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('');
 async function ocr(cv){
  if(!worker){
   const T=await lpLoadLib(),hint=q('#riLang').value;
   const models=hint?['eng',...countries[hint][1].split(' ')]:[...new Set(['eng','bul','ell','srp','sqi','deu',...(LIREG[regionOf()]||[]).flatMap(k=>countries[k]?.[1].split(' ')||[])])];
   worker=await T.createWorker(models,1,lpOcrOpts({errorHandler:()=>{}}));
   if(!d.open){worker.terminate();worker=null;throw Error()}
   await worker.setParameters({tessedit_pageseg_mode:'6'});
  }
    let best=await worker.recognize(cv);
  const score=result=>{const x=extract(result.data.text);return (x.date?22:0)+(x.value?28:0)+(x.cur?20:0)+(result.data.confidence||0)*.3-x.warnings.length*4};
  if(score(best)<84&&cv.getContext){
   try{
    const clean=riClean(cv);
    for(const angle of [0,90,270,180]){
     await checkpoint();const candidate=await worker.recognize(clean(angle));
     if(score(candidate)>score(best))best=candidate;
     if(score(best)>=84)break
    }
   }catch{}
  }
  return best.data.text;
 }
 function count(){
  renderList();const selected=items.filter(i=>i.check.checked),n=selected.filter(i=>i.target.value==='new').length;
  q('#riCount').textContent=selected.length+' ausgewählt · '+n+' neu · '+billSheets(n)+(billSheets(n)===1?' Blatt':' Blätter');
  save.disabled=busy||!selected.length;
  discard.hidden=!items.length||busy;
  cancel.textContent=items.length||busy?'Später fortsetzen':'Schließen';
 }
 function note(s){let p=document.createElement('aside');p.textContent=s;list.append(p)}
 async function add(data,name,mime,pages,read,key,saved){
  const sha256=await hash(data);
  if(seen.has(sha256)||key&&seen.has(key))return note(name+' · bereits vorhanden, übersprungen');
  const meta={id:rid(),name,mime,size:data.byteLength,type:pages?'pdf':'img',pages,sha256,sourcePage:key};
  let text='',error='';
  if(saved){Object.assign(meta,saved.meta);text=saved.text;error=saved.error}else if(pages){try{text=await read()}catch{error='Text nicht lesbar. Bitte manuell zuordnen.'}}
  else{
   const l=await bImg(new Blob([data],{type:mime}));
   try{meta.thumb=attachmentThumb(l.im);meta.w=l.im.naturalWidth;meta.h=l.im.naturalHeight;
    try{text=await ocr(cvDraw(l.im,2200))}catch{error='Texterkennung nicht verfügbar. Bitte manuell zuordnen.'}
   }finally{URL.revokeObjectURL(l.u)}
  }
  if(!d.open)return;
  seen.add(sha256);if(key)seen.add(key);
  const x=saved?.x||extract(text,name,q('#riLang').value),m=match(x,ab.rows.map(r=>({...r,cur:curOf(r)})));
  
  meta.hints=receiptHints(x,text);meta.search=text.replace(/\s+/g,' ').slice(0,6000);const learned=learnedReceipt(x);if(!saved&&learned?.kind&&x.kind==='Sonstiges')x.kind=learned.kind;
  const related=items.find(i=>receiptSimilar(meta.hints,i.meta.hints));
  const duplicate=ab.belege.find(b=>receiptSimilar(meta.hints,b.hints)||b.name===name||m.id&&b.pos===m.id);
  const fuzzy=related||duplicate;
  if(related){related.duplicate=true;if(!restoring)related.check.checked=false;related.a.querySelector('aside').textContent+=' Mögliches Duplikat von '+name}
  
  const safe=m.safe&&!learned?.warn&&!fuzzy&&!error&&pages<=1;
  const target=m.id||(!m.suggested.length&&q('#riNew').checked?'new':'');
  const a=document.createElement('article'),get=k=>a.querySelector('[name="'+k+'"]');
  const field=(k,t,v,type='text')=>'<label>'+t+'<input name="'+k+'" type="'+type+'" value="'+esc(v)+'"></label>';
  const warnings=[error,learned?.note,...x.warnings,m.conflict?'Nummer im Dateinamen passt nicht zur Position.':'',fuzzy?'Mögliches Duplikat oder weiterer Beleg · '+(related?.meta.name||duplicate.name):'',pages>1?'Mehrseitige PDF bleibt zusammen. Alle Seiten prüfen.':'',!safe?'Zuordnung prüfen und bestätigen.':''].filter(Boolean);
  a.innerHTML='<label><input name="use" type="checkbox" '+(safe?'checked':'')+'> <b>'+esc(name)+'</b></label><button name="open">Original ansehen</button> '+esc([countries[x.country]?.[0],x.script,x.date,x.merchant,x.ref,x.value,x.cur,x.kind].filter(Boolean).join(' · '))+
   '<aside>'+esc(warnings.join(' '))+'</aside><label>'+(safe?'Eindeutiger Treffer':m.suggested.length?'Vorschläge · Pos. '+m.suggested.join(', '):'Zuordnung')+'<select name="target">'+opt('','Ohne Zuordnung',target)+opt('new','Neue Position',target)+ab.rows.map((r,j)=>opt(r.id,(j+1)+' · '+[r.datum,r.bez,r.art,r.betrag,curOf(r)].join(' '),target)).join('')+'</select></label>'+
   '<div class="fields">'+field('date','Datum',x.date,'date')+field('merchant','Bezeichnung',x.merchant)+field('ref','Belegnummer extern',x.ref)+'<label>Art<select name="kind">'+ABR_ART.slice(1).map(k=>opt(k,k,x.kind)).join('')+'</select></label>'+field('value','Gesamtbetrag',x.value)+'<label>Währung<select name="cur">'+opt('','Bitte wählen')+ABR_CUR.map(c=>opt(c[0],c[0],x.cur)).join('')+'</select></label>'+field('rate','Kurs je 1 EUR','')+fuelImportFields(x,text)+'</div><details><summary>Erkannten Text ansehen</summary><div style="white-space:pre-wrap">'+esc(text.slice(0,12000))+'</div></details>';
  list.append(a);
  get('open').onclick=()=>{const u=URL.createObjectURL(new Blob([data],{type:mime}));urls.push(u);window.open(u,'_blank','noopener')};
  const help=document.createElement('small');get('rate').after(help);const item={a,help,text,error,x,meta,data,get,safe,duplicate:!!fuzzy,check:get('use'),target:get('target')};items.push(item);
  get('cur').onchange=()=>{get('rate').value=ABR_CUR.find(c=>c[0]===get('cur').value)?.[1]||'';get('rate').readOnly=!!get('rate').value};
  get('cur').onchange();
  const toggle=()=>{a.querySelector('.fields').hidden=item.target.value!=='new';count()};
  item.target.onchange=()=>{item.check.checked=true;toggle();a.querySelector('label select').parentNode.firstChild.textContent='Manuelle Zuordnung'};
  item.check.onchange=count;
  if(saved){
   item.target.value=saved.target;
   get('cur').value=saved.values.cur;get('cur').onchange();
   for(const k of fields)if(saved.values[k]!=null)get(k).value=saved.values[k];
   item.remote=saved.remote;item.auto=saved.auto;item.check.checked=saved.checked&&item.target.value===saved.target;
  }
  decorate(item);toggle();a.addEventListener('input',()=>fuelImportPreview(a,get));fuelImportPreview(a,get);if(!restoring){rates();queue()}
  
 }

 async function pdf(data,name){
  let doc;
  try{
   const lib=await lpPdfLib();
   doc=await lib.getDocument({data:new Uint8Array(data.slice(0)),isEvalSupported:false}).promise;
   const split=q('#riSplit').checked&&doc.numPages>1,source=split?await hash(data):'',P=split?(await needLib('pdf')).PDFDocument:null,base=split?await P.load(data):null;
   async function page(n){await checkpoint();
    const p=await doc.getPage(n);
    try{
     let last,t='';
     for(const i of (await p.getTextContent()).items){if(!i.str)continue;let y=i.transform[5];t+=(last!=null&&Math.abs(last-y)>3?'\n':' ')+i.str+(i.hasEOL?'\n':'');last=y}
     if(t.trim().length>12&&/\d/.test(t))return t;
     const v=p.getViewport({scale:1}),viewport=p.getViewport({scale:Math.min(3,2200/Math.max(v.width,v.height))}),cv=document.createElement('canvas');
     cv.width=viewport.width;cv.height=viewport.height;await p.render({canvasContext:cv.getContext('2d'),viewport}).promise;
     return await ocr(cv);
    }finally{p.cleanup()}
   }
   if(split){
    for(let n=1;n<=doc.numPages&&d.open;n++){
     status.textContent=name+' · Seite '+n+' von '+doc.numPages;
     const one=await P.create();one.addPage((await one.copyPages(base,[n-1]))[0]);
     const bytes=await one.save();await add(bytes.buffer,name.replace(/\.pdf$/i,'')+'-'+n+'.pdf','application/pdf',1,()=>page(n),source+':'+n);
    }
   }else await add(data,name,'application/pdf',doc.numPages,async()=>{let t='';for(let n=1;n<=doc.numPages&&d.open;n++)t+=await page(n)+'\n';return t});
  }finally{await doc?.destroy()}
 }
 const input=q('input[type=file]');
 async function run(files){await ready; if(!d.open)return;
  if(busy||!files.length)return;
  busy=true;done=0;total=files.length;filter='all';count();q('section').inert=true;
  try{
   status.textContent='Prüfe vorhandene Belege …';
   if(!known){for(const b of ab.belege){
    if(b.sourcePage)seen.add(b.sourcePage);
    if(b.sha256)seen.add(b.sha256);else{let o=await bGetLocal(b.id);if(o)seen.add(await hash(o.data))}
   }known=true}
   for(let [j,f] of files.entries()){done=j;progress();await checkpoint();
    if(!d.open)break;
    status.textContent=(j+1)+' / '+files.length+' · '+f.name+' · Beim ersten Scan werden Sprachpakete geladen.';
    try{
     if(!f.size||f.size>15*1024*1024)throw Error('Datei leer oder größer als 15 MB');
     const data=await f.arrayBuffer(),b=new Uint8Array(data),head=String.fromCharCode(...b.slice(0,12));
     const mime=head.startsWith('%PDF-')?'application/pdf':b[0]===255&&b[1]===216?'image/jpeg':b[0]===137&&head.slice(1,4)==='PNG'?'image/png':head.slice(8)==='WEBP'?'image/webp':'';
     if(!mime)throw Error('Bitte JPEG, PNG, WebP oder PDF wählen');
     if(mime==='application/pdf')await pdf(data,f.name);else await add(data,f.name,mime,0);
    }catch(err){note(f.name+' · '+err.message)}
   }
   done=total;renderList();status.textContent=plural(items.length,'Beleg','Belege')+' in der Vorschau. Auswahl prüfen. Bestehende Positionen bleiben unverändert.';
  }catch(err){status.textContent=err.message}
  finally{worker?.terminate();worker=null;busy=false;input.value='';q('section').inert=false;count()}
 }
 input.onchange=()=>run([...input.files]);d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();return run([...e.dataTransfer.files])};
 
 const ready=(async()=>{
   q('section').inert=true;restoring=true;
   try{
    const draft=await bGetLocal(draftId);
    if(!draft||!d.open)return;
    for(const entry of draft.records){
     const {name,mime,pages,sourcePage,sha256}=entry.meta;
     if(!d.open)return;
     if(!ab.belege.some(b=>b.sha256===sha256||sourcePage&&b.sourcePage===sourcePage))await add(entry.data,name,mime,pages,null,sourcePage,entry);
    }
    rates();count();status.textContent='Lokaler Entwurf wiederhergestellt · '+plural(items.length,'Beleg','Belege');
    if(initial!==draft.initial)refresh()
   }catch{status.textContent='Entwurf konnte nicht vollständig geladen werden.'}
   finally{q('section').inert=false;restoring=false}
 })();
 save.onclick=async()=>{
  if(busy||save.disabled)return;
  const rows=[],files=[],staged=[],fuelQueue=[],tankBefore=JSON.stringify(S.tank),chosen=items.filter(i=>i.check.checked);
  const verify=()=>{if(scope!==receiptScope())throw Error('Bereich geändert. Bitte zur bisherigen Abrechnung zurückkehren.');if(initial!==snapshot()){refresh();throw Error('Abrechnung aktualisiert. Bitte Auswahl bestätigen.')}};
  let nb=Math.max(0,...ab.rows.map(r=>+r.beleg||0));
  try{
   verify();
   for(const {get,target,meta} of chosen){
    let pos=target.value;
    if(pos==='new'){
     const v=k=>get(k).value.trim(),price=/^\d+(?:[.,]\d{1,2})?$/.test(v('value'))?amount(v('value')):null,kurs=Number(v('rate').replace(',','.'));
     if(!v('date')||!v('cur')||!v('merchant')||!(price>0)||!(kurs>0&&Number.isFinite(kurs))){
      expand(items.find(i=>i.meta===meta));target.scrollIntoView({block:'center'});throw Error(meta.name+' · Datum, Bezeichnung, Betrag, Währung und Kurs prüfen.')
     }
     pos=rid();rows.push({id:pos,t:Date.now()+rows.length,datum:v('date'),art:v('kind'),bez:v('merchant'),beleg:++nb,betrag:price.toFixed(2),cur:v('cur'),kurs,info:v('ref')?'Beleg '+v('ref'):'',rateSource:items.find(i=>i.meta===meta).remote?'Frankfurter '+v('date'):'',tour:bTourSel()?S.tour:''});
     fuelPlan(rows.at(-1),items.find(i=>i.meta===meta),fuelQueue);
    }
    files.push({...meta,hints:{...meta.hints,shop:target.value==='new'?receiptHints({merchant:get('merchant').value},'').shop:meta.hints.shop},pos,added:Date.now()});
   }
   verify();clearTimeout(timer);busy=writing=true;await serial;d.inert=true;status.textContent='Speichere …';
   for(const {meta,data} of chosen){staged.push(meta.id);if(!await bPut({id:meta.id,data,mime:meta.mime}))throw Error('Lokaler Speicher nicht verfügbar.')}
   verify();if(fuelQueue.length&&tankBefore!==JSON.stringify(S.tank))throw Error('Tankprotokoll geändert. Bitte erneut prüfen.');saveLinked(ab.rows.concat(rows),ab.belege.concat(files),fuelQueue);
  }catch(err){
   for(const id of staged)await bDel(id);
   busy=writing=d.inert=false;queue();status.textContent=err.message;q('#riCount').textContent=err.message;return;
  }
  receiptLast=JSON.parse(JSON.stringify({scope,rows,files,fuelQueue}));close();await bDel(draftId);abMark();drawAbr();toast(plural(files.length,'Beleg','Belege')+' übernommen · '+plural(rows.length,'neue Position','neue Positionen'));
 };
});

function privacyControl(){
 if(!canEdit('bericht'))return;
 const scope=shareContext(),links=rbLinks(),entries=Object.entries(links);
 const counts=[['Abgaben',S.abgaben.length],['Abgabefotos',S.abgaben.reduce((n,a)=>n+(a.fotos||[]).length,0)],['Tankprotokolle',Object.keys(S.tank||{}).length],['Archivstände im Browser',jaCache().length]];
 const d=financeDialog('Datenschutz prüfen','<p>Diese Daten können nach dem Jahreswechsel erhalten bleiben. Prüfe auch Bericht, Freitexte, Downloads und andere Geräte.</p>'+counts.map(([label,n])=>'<p><b>'+n+'</b> · '+label+'</p>').join('')+'<h3>Web-Freigaben dieses Browsers</h3><p>Lokaler Stand. Pausieren stoppt weitere automatische Aktualisierungen in diesem Browser. Die bereits veröffentlichte Fassung bleibt erreichbar, bis die Freigabe online widerrufen wird oder abläuft.</p>'+
 (entries.map(([key,l],i)=>'<section class="dss"><b>'+esc(l.lab||'Roadbook')+'</b><p>'+esc(String(l.d||'').slice(0,10))+' · '+(shareActive(l)?'Aktualisierung aktiv':'Keine automatische Aktualisierung für diese Mappe')+'</p>'+
 (shareActive(l)?'<button data-pause="'+i+'">Pausieren</button> ':'')+'<button data-revoke="'+i+'">Link widerrufen</button></section>').join('')||'<p>Keine ausgehenden Freigaben gespeichert.</p>')+
 '<a href="datenschutz.html" target="_blank" rel="noreferrer">Datenschutzhinweise</a>');
 d.addEventListener('click',async e=>{
  const btn=e.target.closest('[data-pause],[data-revoke]');if(!btn)return;
  const [key,l]=entries[+(btn.dataset.pause??btn.dataset.revoke)],live=rbLinks(),msg=d.querySelector('[role=status]');
  if(scope!==shareContext()||!canEdit('bericht')||live[key]?.id!==l.id||RBA.busy){msg.textContent='Daten geändert oder Abgleich läuft. Bitte erneut öffnen.';return}
  if(btn.dataset.pause!=null){
   live[key].paused=true;rbLinksSave(live);
   if(!rbLinks()[key]?.paused){msg.textContent='Speichern fehlgeschlagen.';return}
  }else{
   if(!confirm('Diese Web-Freigabe für alle Empfänger widerrufen?'))return;
   btn.disabled=true;const ok=await rbRevoke(key);btn.disabled=false;
   if(!ok){rbLinkDraw();msg.textContent='Widerruf nicht bestätigt. Bitte erneut versuchen.';return}
   toast('Widerruf bestätigt. Offline-Kopien können bleiben.');
  }
  d.close();rbLinkDraw();privacyControl();
 });
}
document.addEventListener('click',e=>{if(e.target.closest('[data-privacy-control]'))privacyControl()});
cloudInit().finally(()=>{deviceQueue();distRoute()});

})();
