---
name: sounds-for-worksheets
description: افزودن ۵۰ صدای کودکانه و دوستانه فارسی (تشویق، خوش‌آمدگویی، تلاش مجدد، راهنمایی و پایان)، افکت‌های صوتی و موسیقی پس‌زمینه کودکانه به کاربرگ‌های تعاملی HTML با انیمیشن Loading، مدیریت هوشمند صدا و پرسش از معلم پیش از ساخت کاربرگ.
---

# مهارت صداگذاری کاربرگ‌های تعاملی HTML (Sounds for Worksheets)

این مهارت به هوش مصنوعی کمک می‌کند کاربرگ‌های تعاملی HTML را از حالت خشک و بی‌صدا خارج کرده و به یک تجربه آموزشی زنده، شاد و حرفه‌ای با **۵۰ صدای کودکانه و دوستانه فارسی**، **افکت‌های صوتی (SFX)** و **موسیقی پس‌زمینه** تبدیل کند.

**آدرس پایه فایل‌های صوتی (Base URL):**
`https://www.ali.id.ir/apps/sound-skill`

---

## مرحله ۱: گفت‌وگو و پرسش از معلم (الزامی پیش از نوشتن کد)

قبل از اینکه کد HTML کاربرگ را بنویسی، **حتماً** گزینه‌های صوتی زیر را به زبان ساده و صمیمی به معلم معرفی کن و این **۴ سوال کوتاه** را از او بپرس (به معلم بگو می‌تواند بنویسد «هر چی خودت صلاح می‌دونی» تا بهترین گزینه را بر اساس سن دانش‌آموزان انتخاب کنی):

1. **موضوع کاربرگ و پایه تحصیلی:** موضوع درس چیست و دانش‌آموزان چه سنی دارند؟ (مثلاً ریاضی دوم دبستان، علوم پنجم، زبان، پیش‌دبستانی...)
2. **موسیقی پس‌زمینه (BGM — همگی با لایسنس CC0):** کدام موسیقی پس‌زمینه در طول کاربرگ پخش شود؟
   - `happy_ukulele` — شاد، کودکانه و گرم (مناسب دبستان و بازی)
   - `cheerful_adventure` — شاد و ماجراجویانه (مناسب داستان، علوم و مراحل)
   - `playful_quiz` — پرانرژی و مسابقه‌ای (مناسب کوییز و چالش‌ها)
   - `calm_focus` — آرام و تمرکزی با پیانو (مناسب ریاضی، درک مطلب و تفکر)
   - `sunny_morning` — ملایم و صبحگاهی (مناسب کاربرگ‌های روزانه و شاد)
   - `fairy_story` — رویایی و قصه‌گو (مناسب ادبیات، داستان و پیش‌دبستانی)
   - `puzzle_mystery` — معمایی و فکری (مناسب جدول، پازل و معما)
   - `space_exploration` — فضایی و علمی (مناسب علوم، نجوم و تکنولوژی)
   - `winter_calm` — آرام و برفی/طبیعت (مناسب مطالعه و تمرکز عمیق)
   - `hero_mission` — هیجانی و ماموریتی (مناسب مسابقات و مراحل پایانی)
   - `none` — بدون موسیقی پس‌زمینه
3. **بسته صدای گوینده و افکت‌ها:** کدام موارد فعال باشند؟
   - **پکیج کامل (پیشنهادی):** خوش‌آمدگویی + تشویق‌های متنوع («صد آفرین»، «باریکلا»، «معرکه‌ست»...) + تلاش مجدد مهربانانه + پیام پایان + افکت‌های صوتی پایه (کلیک، تیک، تشویق) + افکت‌های موضوعی (مثل صدای حیوانات، آب‌وهوا، رعدوبرق، وسایل نقلیه یا انفجار در صورت مرتبط بودن با درس)
   - **فقط بازخورد کوتاه:** فقط افکت‌های صوتی + تشویق و تلاش مجدد بدون خوش‌آمدگویی
4. **شروع و کنترل صدا:** آیا موافقید ابتدا یک صفحه **Loading** برای بارگذاری کامل صداها نمایش داده شود و پس از آن با دکمه **«شروع کاربرگ»** (برای حل مشکل پخش خودکار صدا در موبایل و سافاری) و دکمه شناور **قطع/وصل صدا** در گوشه صفحه اجرا شود؟

> پس از دریافت پاسخ معلم (یا اگر معلم گفت خودت انتخاب کن)، کاربرگ را دقیقاً با همان تنظیمات بساز.

---

## مرحله ۲: کاتالوگ فایل‌های صوتی آماده

همه فایل‌ها با فرمت `MP3` بهینه‌سازی‌شده برای بارگذاری سریع در مرورگر هستند.

### الف) صداهای کودکانه و دوستانه فارسی — ۵۰ فایل (`audio/voice/`)

<!-- VOICE_TABLE_START -->
| شناسه | آدرس کامل (URL) | متن گفتار | کاربرد پیشنهادی |
| :--- | :--- | :--- | :--- |
| `welcome_hello` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/welcome_hello.mp3` | «سلام دوست من! خوش اومدی، آماده‌ای با هم شروع کنیم؟» | بلافاصله پس از کلیک روی دکمه شروع کاربرگ |
| `welcome_ready` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/welcome_ready.mp3` | «سلام قهرمان! بیا با هم این کاربرگ جذاب رو حل کنیم.» | شروع کاربرگ‌های چالشی/مسابقه‌ای |
| `start_lets_go` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/start_lets_go.mp3` | «بزن بریم! با دقت به سوال‌ها نگاه کن.» | شروع مرحله اول یا پس از دستورالعمل |
| `praise_sad_afarin` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_sad_afarin.mp3` | «صد آفرین رفیق! خیلی عالی بود.» | پاسخ درست (چرخش تصادفی) |
| `praise_aali` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_aali.mp3` | «عالی بود! جواب کاملاً درسته.» | پاسخ درست (چرخش تصادفی) |
| `praise_barikalla` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_barikalla.mp3` | «باریکلا به تو! چه هوش بالایی داری.» | پاسخ درست (چرخش تصادفی) |
| `praise_maareke` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_maareke.mp3` | «معرکه‌ست! همین‌طور ادامه بده.» | پاسخ درست (چرخش تصادفی) |
| `praise_hero` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_hero.mp3` | «آفرین قهرمان! خیلی خوب جواب دادی.» | پاسخ درست (چرخش تصادفی) |
| `praise_clap` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_clap.mp3` | «دست مریزاد! دقیقاً همینه.» | پاسخ درست (چرخش تصادفی) |
| `praise_no_words` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_no_words.mp3` | «حرف نداری! دقیقاً درست گفتی.» | پاسخ درست (چرخش تصادفی) |
| `praise_brilliant` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_brilliant.mp3` | «هورا! چه جواب هوشمندانه‌ای.» | پاسخ درست (چرخش تصادفی) |
| `retry_no_problem` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_no_problem.mp3` | «اشکال نداره دوست من، دوباره امتحان کن!» | پاسخ نادرست (چرخش تصادفی) |
| `retry_close` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_close.mp3` | «خیلی نزدیک بود! یه بار دیگه با دقت فکر کن.» | پاسخ نادرست (چرخش تصادفی) |
| `retry_try_again` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_try_again.mp3` | «عجله نکن، دوباره تلاش کن حتماً می‌تونی!» | پاسخ نادرست (چرخش تصادفی) |
| `retry_careful` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_careful.mp3` | «یه کم بیشتر دقت کن، مطمئنم جواب درست رو پیدا می‌کنی.» | پاسخ نادرست (چرخش تصادفی) |
| `retry_learning` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_learning.mp3` | «نگران نباش، اشتباه کردن بخشی از یادگیریه!» | پاسخ نادرست (چرخش تصادفی) |
| `next_question` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/next_question.mp3` | «عالیه! حالا بریم سراغ سوال بعدی.» | انتقال به سوال یا مرحله بعدی |
| `hint_think` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/hint_think.mp3` | «خوب به راهنمایی دقت کن و جواب درست رو انتخاب کن.» | هنگام باز کردن دکمه راهنمایی (Hint) |
| `halfway_there` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/halfway_there.mp3` | «نصف کاربرگ رو حل کردی، عالیه!» | رسیدن به نیمه کاربرگ |
| `last_question` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/last_question.mp3` | «سوال آخره! تمرکز کن که عالی تمومش کنی.» | شروع آخرین سوال کاربرگ |
| `time_up` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/time_up.mp3` | «وقت تموم شد! بیا ببینیم چیکار کردی.» | اتمام تایمر (در صورت وجود تایمر) |
| `finish_congrats` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_congrats.mp3` | «تبریک میگم! کاربرگ رو با موفقیت تموم کردی.» | پایان کاربرگ (نمره خوب) |
| `finish_tired` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_tired.mp3` | «خسته نباشی رفیق! امروز فوق‌العاده بودی.» | پایان کاربرگ |
| `finish_perfect` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_perfect.mp3` | «فوق‌العاده بود! هیچ اشتباهی نداشتی، صد آفرین!» | پایان کاربرگ با نمره کامل (۱۰۰٪) |
| `finish_good_effort` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_good_effort.mp3` | «تلاش خیلی خوبی بود، دفعه بعد حتی بهتر هم می‌شی!» | پایان کاربرگ برای تشویق به تمرین بیشتر |
| `guide_read_carefully` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/guide_read_carefully.mp3` | «با دقت سوال رو بخون و بهترین گزینه رو انتخاب کن.» | راهنمایی ابتدای سوالات تستی |
| `guide_new_stage` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/guide_new_stage.mp3` | «آماده باش! مرحله جدید شروع شد.» | ورود به بخش یا مرحله جدید |
| `guide_almost_done` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/guide_almost_done.mp3` | «عالی پیش میری، فقط چند تا سوال دیگه مونده!» | انگیزه‌بخشی در سوالات پایانی |
| `guide_use_hint` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/guide_use_hint.mp3` | «اگر مطمئن نیستی می‌تونی از دکمه راهنما کمک بگیری.» | پیشنهاد استفاده از راهنما |
| `guide_focused` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/guide_focused.mp3` | «آفرین که تا اینجا با دقت اومدی!» | تشویق میان‌راهی |
| `praise_awesome_point` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_awesome_point.mp3` | «محشره! یه امتیاز دیگه گرفتی.» | پاسخ درست در کاربرگ امتیازی |
| `praise_super_hero` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_super_hero.mp3` | «فوق‌العاده بود قهرمان!» | پاسخ درست (چرخش تصادفی) |
| `praise_fast_smart` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_fast_smart.mp3` | «چقدر سریع و درست جواب دادی!» | پاسخ درست سریع |
| `praise_learned_well` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_learned_well.mp3` | «ایول! معلومه خیلی خوب درس رو یاد گرفتی.» | پاسخ درست (چرخش تصادفی) |
| `praise_proud_of_you` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_proud_of_you.mp3` | «درسته! خیلی باهوشی رفیق.» | پاسخ درست (چرخش تصادفی) |
| `praise_nice_solve` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/praise_nice_solve.mp3` | «خیلی قشنگ حلش کردی، ادامه بده!» | پاسخ درست (چرخش تصادفی) |
| `retry_calm_look` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_calm_look.mp3` | «یک بار دیگه با آرامش به سوال نگاه کن.» | پاسخ نادرست (چرخش تصادفی) |
| `retry_so_close` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_so_close.mp3` | «خیلی نزدیک شدی، یه خرده دیگه فکر کن!» | پاسخ نادرست (چرخش تصادفی) |
| `retry_not_this_one` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_not_this_one.mp3` | «این گزینه نبود، ولی مطمئنم الان درستش رو پیدا می‌کنی.» | پاسخ نادرست (چرخش تصادفی) |
| `retry_watch_clues` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/retry_watch_clues.mp3` | «به نشانه‌ها دقت کن، حتماً یادت میاد!» | پاسخ نادرست (چرخش تصادفی) |
| `timer_started` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/timer_started.mp3` | «تایمر شروع شد! ببینیم چقدر سریع می‌تونی حلش کنی.» | شروع سوالات زمان‌دار |
| `timer_ten_seconds` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/timer_ten_seconds.mp3` | «فقط ده ثانیه وقت باقی مونده!» | هشدار ۱۰ ثانیه پایانی تایمر |
| `action_drag_drop` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/action_drag_drop.mp3` | «کارت‌ها رو با دقت به جای درستشون بکش.» | دستورالعمل سوال کشیدن و رها کردن (Drag & Drop) |
| `action_match_lines` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/action_match_lines.mp3` | «جمله‌ها رو به تصویر مربوط وصل کن.» | دستورالعمل سوال وصل‌کردنی |
| `action_fill_blank` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/action_fill_blank.mp3` | «جای خالی رو با کلمه مناسب پر کن.» | دستورالعمل سوال جای خالی |
| `action_listen_again` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/action_listen_again.mp3` | «یه بار دیگه خوب گوش بده و بعد انتخاب کن.» | دستورالعمل سوالات شنیداری |
| `finish_most_correct` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_most_correct.mp3` | «آفرین! بیشتر سوال‌ها رو درست جواب دادی.» | پایان کاربرگ (نمره بالا) |
| `finish_many_correct` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_many_correct.mp3` | «یافتن این همه جواب درست کار هر کسی نیست، تبریک!» | پایان کاربرگ (عملکرد درخشان) |
| `finish_try_higher` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_try_higher.mp3` | «مرسی از تلاشت! می‌تونی دوباره کاربرگ رو برای امتیاز بالاتر تمرین کنی.» | تشویق به تکرار کاربرگ |
| `finish_great_class` | `https://www.ali.id.ir/apps/sound-skill/audio/voice/finish_great_class.mp3` | «کلاس امروز فوق‌العاده بود، خسته نباشی!» | پایان کاربرگ و خداحافظی |
<!-- VOICE_TABLE_END -->

### ب) موسیقی پس‌زمینه — ۱۰ فایل CC0 (`audio/bgm/`)

| شناسه | آدرس کامل (URL) | سبک و کاربرد |
| :--- | :--- | :--- |
| `happy_ukulele` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/happy_ukulele.mp3` | شاد، کودکانه و گرم (مناسب دبستان و بازی) |
| `cheerful_adventure` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/cheerful_adventure.mp3` | شاد و ماجراجویانه (مناسب داستان و علوم) |
| `playful_quiz` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/playful_quiz.mp3` | پرانرژی و مسابقه‌ای (مناسب کوییز و چالش) |
| `calm_focus` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/calm_focus.mp3` | آرام و تمرکزی با پیانو (مناسب ریاضی و درک مطلب) |
| `sunny_morning` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/sunny_morning.mp3` | ملایم و مثبت (مناسب تمرین‌های روزانه) |
| `fairy_story` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/fairy_story.mp3` | رویایی و قصه‌گو (مناسب ادبیات و پیش‌دبستانی) |
| `puzzle_mystery` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/puzzle_mystery.mp3` | معمایی و فکری (مناسب معما و پازل) |
| `space_exploration` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/space_exploration.mp3` | فضایی و علمی (مناسب علوم و نجوم) |
| `winter_calm` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/winter_calm.mp3` | آرام و طبیعت (مناسب مطالعه و تمرکز) |
| `hero_mission` | `https://www.ali.id.ir/apps/sound-skill/audio/bgm/hero_mission.mp3` | هیجانی و ماموریتی (مناسب مراحل مسابقه‌ای) |

### ج) افکت‌های صوتی — ۳۶ فایل CC0 (`audio/sfx/`)

#### ۱) رابط کاربری، جشن و کلاس درس
| شناسه | آدرس کامل (URL) | کاربرد |
| :--- | :--- | :--- |
| `click` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/click.mp3` | کلیک روی دکمه‌ها و گزینه‌ها |
| `correct` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/correct.mp3` | زنگ شادی پاسخ درست |
| `wrong` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/wrong.mp3` | صدای ملایم و غیرترسناک پاسخ اشتباه |
| `next` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/next.mp3` | افکت ملایم رفتن به سوال بعد |
| `finish` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/finish.mp3` | فانفار پیروزی و پایان کاربرگ |
| `applause` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/applause.mp3` | تشویق و دست زدن جمعی |
| `fireworks` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/fireworks.mp3` | آتش‌بازی جشن موفقیت |
| `confetti` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/confetti.mp3` | ترکیدن کاغذ رنگی |
| `clock_tick` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/clock_tick.mp3` | تیک‌تاک ساعت و تایمر |
| `alarm` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/alarm.mp3` | زنگ هشدار اتمام زمان |
| `chalk_write` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/chalk_write.mp3` | نوشتن روی تخته با گچ |
| `page_turn` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/page_turn.mp3` | ورق زدن کتاب یا صفحه |
| `doorbell` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/doorbell.mp3` | زنگ در / اعلان جذاب |
| `magic_sparkle` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/magic_sparkle.mp3` | درخشش جادویی (برای کشف یا راهنما) |
| `bounce` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/bounce.mp3` | پرش کارتونی |

#### ۲) آب‌وهوا و طبیعت
| شناسه | آدرس کامل (URL) | کاربرد |
| :--- | :--- | :--- |
| `rain` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/rain.mp3` | صدای باران |
| `thunder` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/thunder.mp3` | رعد و برق |
| `water_stream` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/water_stream.mp3` | جریان آب و رودخانه |
| `water_splash` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/water_splash.mp3` | پاشیدن آب |
| `bubbles` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/bubbles.mp3` | صدای حباب آب (آزمایش علوم/دریا) |

#### ۳) حیوانات
| شناسه | آدرس کامل (URL) | کاربرد |
| :--- | :--- | :--- |
| `birds` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/birds.mp3` | آواز پرندگان در طبیعت |
| `crow` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/crow.mp3` | صدای کلاغ |
| `dog_bark` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/dog_bark.mp3` | پارس سگ |
| `cat_meow` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/cat_meow.mp3` | صدای میو گربه |
| `monster_roar` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/monster_roar.mp3` | غرش حیوان / هیولا (قصه و بازی) |

#### ۴) وسایل نقلیه
| شناسه | آدرس کامل (URL) | کاربرد |
| :--- | :--- | :--- |
| `car_rev` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/car_rev.mp3` | گاز دادن خودرو |
| `car_skid` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/car_skid.mp3` | صدای ترمز و کشیده شدن لاستیک |
| `train` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/train.mp3` | حرکت قطار |
| `train_whistle` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/train_whistle.mp3` | سوت قطار |
| `helicopter` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/helicopter.mp3` | ملخ هلیکوپتر |
| `siren` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/siren.mp3` | آژیر خودروی امدادی |
| `highway` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/highway.mp3` | صدای جاده و ترافیک |

#### ۵) رویدادها و اتفاقات
| شناسه | آدرس کامل (URL) | کاربرد |
| :--- | :--- | :--- |
| `explosion` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/explosion.mp3` | انفجار (آزمایش، داستان یا بازی) |
| `explosion_retro` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/explosion_retro.mp3` | انفجار کارتونی/رترو |
| `door_open` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/door_open.mp3` | باز شدن در |
| `glass_break` | `https://www.ali.id.ir/apps/sound-skill/audio/sfx/glass_break.mp3` | شکستن شیشه |

---

## مرحله ۳: قوانین اجرایی و فنی (بسیار مهم — حتماً رعایت شود)

هنگام ساخت فایل HTML کاربرگ، رعایت این نکات **اجباری** است:

1. **فونت استاندارد فارسی (طبق راهنمای رسمی Font Skill):**
   - فونت کاربرگ را **حتماً** مطابق `https://ali.id.ir/apps/font-skill/llm.txt` تنظیم کن:
     - در `<head>` حتماً این استایل‌شیت را لود کن:
       `https://ali.id.ir/apps/font-skill/css/v1/fonts.css`
     - برای تیترها (`h1`, `h2`, `h3`, `.fa-heading`) **فقط** از فونت `"Lalezar"` با `font-weight: 400` و `line-height: 1.35` استفاده کن.
     - برای متن و گزینه‌ها (`body`, `.fa-body`) **فقط** از فونت `"Mikhak"` (وزن‌های `400`, `500`, `700`) با `font-size: 19px` (حداقل `18px`) و `line-height: 1.9` استفاده کن.
     - **هرگز** از `Vazirmatn`، `Vazir`، `Tahoma`، `Arial` یا فونت Base64 استفاده نکن؛ ولی fallback stack استاندارد (`"Geeza Pro", "Segoe UI", system-ui, sans-serif`) و بررسی `document.fonts` را قرار بده.
     - از اعداد فارسی (`۰۱۲۳۴۵۶۷۸۹`) و نیم‌فاصله (`‌`) در متن‌های فارسی استفاده کن.
2. **صفحه Loading واقعی برای پیش‌بارگذاری (صداها + فونت‌ها):**
   - بلافاصله هنگام باز شدن صفحه، یک لایه تمام‌صفحه (Overlay) جذاب با انیمیشن و نوار پیشرفت (`۰٪` تا `۱۰۰٪`) نمایش بده: مثلاً «در حال آماده‌سازی صداها و کاربرگ...».
   - **فقط** فایل‌های صوتی مورد نیاز همان کاربرگ را (نه کل ۹۶ فایل را) در `ASSETS` قرار بده و با صف هم‌زمان محدود (حداکثر ۴ دانلود هم‌زمان تا مرورگر موبایل قفل نکند) پیش‌بارگذاری کن.
   - هم‌زمان منتظر آماده شدن `document.fonts.ready` (با تایم‌اوت ۴ ثانیه) و فایل‌های صوتی (هر فایل حداکثر **۸ ثانیه** تایم‌اوت ایمنی) بمان تا کاربرگ هرگز روی صفحه Loading گیر نکند.
3. **دکمه «شروع کاربرگ» برای دور زدن محدودیت Autoplay مرورگرها:**
   - مرورگرهای موبایل، آیفون (Safari) و دسکتاپ اجازه پخش خودکار صدا قبل از اولین کلیک کاربر را نمی‌دهند.
   - پس از رسیدن Loading به `۱۰۰٪`، دکمه بزرگ و جذاب **«شروع کاربرگ 🚀»** را نمایش بده. با کلیک روی آن:
     - متد `sound.unlock()` اجرا شود (برای باز کردن قفل `AudioContext` در iOS/Safari و Android).
     - صفحه Loading محو شود.
     - موسیقی پس‌زمینه (در صورت انتخاب) با ولوم ملایم (`0.20`) شروع شود.
     - صدای خوش‌آمدگویی (`welcome_hello` یا `welcome_ready`) پخش شود.
4. **مدیریت هوشمند صدا (Web Audio API + Audio Ducking + سازگاری iOS):**
   - هرگز فقط به `audio.volume` تکیه نکن (چون در iOS Safari تغییر `volume` روی تگ `<audio>` نادیده گرفته می‌شود!). از `WorksheetSoundEngine` زیر که بر پایه `AudioContext` و `GainNode` (با fallback خودکار) نوشته شده استفاده کن.
   - هرگز دو صدای گفتاری هم‌زمان روی هم پخش نشوند؛ پیش از پخش صدای جدید، صدای قبلی متوقف شود.
   - **Audio Ducking:** هنگام پخش صدای گوینده (Voice)، ولوم موسیقی پس‌زمینه به‌طور نرم به `0.05` کاهش یابد و پس از اتمام صدا به `0.20` برگردد.
   - برای تشویق و تلاش مجدد، از آرایه صداها **به‌صورت تصادفی و بدون تکرار پشت‌سرهم** انتخاب کن.
   - اگر در یک سوال از افکت‌های محیطی/حلقه‌ای (مثل `rain`، `clock_tick`، `helicopter`) با `loop: true` استفاده کردی، با تغییر سوال حتماً `stopAllSfx()` را صدا بزن.
5. **کنترل‌های شناور صدا و مدیریت تغییر تب (Tab Visibility):**
   - در گوشه بالای صفحه (بالا-چپ در چیدمان راست‌به‌چپ) دو دکمه همیشه در دسترس قرار بده:
     - دکمه قطع/وصل **همه صداها** (`🔊` / `🔇`)
     - دکمه قطع/وصل **موسیقی پس‌زمینه** (`🎵`)
   - با صدا زدن `sound.bindVisibility()`، اگر دانش‌آموز تب مرورگر را بست یا به برنامه دیگری رفت، موسیقی پس‌زمینه به‌صورت خودکار متوقف و هنگام بازگشت دوباره پخش شود.
6. **کپی‌رایت دائم و غیرقابل حذف (شرط الزامی استفاده از Skill):**
   - **استفاده از این Skill مشروط به درج کپی‌رایت است.** در پایین تمامی کاربرگ‌های ساخته‌شده (در فوتر دائمی و خوانا با کنتراست مناسب)، حتماً متن دقیق زیر را قرار بده و آن را حذف یا مخفی نکن:
     `طراحی شده توسط www.ali.id.ir`
   - نمونه کد فوتر پیشنهادی:
     ```html
     <footer style="margin-top:28px;padding:12px 16px;text-align:center;font-size:14px;color:#475569;border-top:1px solid #e2e8f0;">
       طراحی شده توسط <a href="https://www.ali.id.ir" target="_blank" rel="noopener" style="color:#4f46e5;text-decoration:none;font-weight:700;">www.ali.id.ir</a>
     </footer>
     ```

---

## مرحله ۴: الگوی کامل HTML و کد آماده `WorksheetSoundEngine`

### الف) الگوی `<head>` استاندارد (فونت + RTL)

```html
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="preconnect" href="https://ali.id.ir" crossorigin />
  <link rel="preconnect" href="https://www.ali.id.ir" crossorigin />
  <link rel="stylesheet" href="https://ali.id.ir/apps/font-skill/css/v1/fonts.css" />
  <style>
    :root {
      --font-heading: "Lalezar", "B Titr", "Geeza Pro", system-ui, sans-serif;
      --font-body: "Mikhak", "Segoe UI", "Geeza Pro", system-ui, sans-serif;
    }
    body {
      font-family: var(--font-body);
      font-size: 19px;
      line-height: 1.9;
    }
    h1, h2, h3, .fa-heading {
      font-family: var(--font-heading);
      font-weight: 400;
      line-height: 1.35;
    }
  </style>
</head>
```

### ب) موتور صوتی `WorksheetSoundEngine` (سازگار با دسکتاپ، اندروید و iOS Safari)

```javascript
class WorksheetSoundEngine {
  constructor(assets, bgmKey = null) {
    this.assets = assets; // فقط کلیدهای مورد استفاده در کاربرگ: { key: url }
    this.bgmKey = bgmKey;
    this.rawBuffers = new Map();     // key -> ArrayBuffer
    this.decodedBuffers = new Map(); // key -> AudioBuffer
    this.objectUrls = new Map();     // fallback URL for HTMLAudioElement
    this.ctx = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.voiceGain = null;
    this.bgmSource = null;
    this.bgmFallback = null;
    this.currentVoice = null;
    this.activeSfx = new Set();
    this.mutedAll = false;
    this.mutedBgm = false;
    this.bgmStarted = false;
    this.bgmBaseVol = 0.20;
    this.bgmDuckVol = 0.05;
    this.lastRandom = {};
  }

  async preloadAll(onProgress) {
    const entries = Object.entries(this.assets);
    const total = entries.length + 1; // +1 برای بارگذاری فونت‌ها
    let done = 0;
    const tick = () => {
      done++;
      if (onProgress) onProgress(Math.min(100, Math.round((done / total) * 100)));
    };

    const fontsTask = Promise.race([
      document.fonts?.ready || Promise.resolve(),
      new Promise(r => setTimeout(r, 4000))
    ]).finally(tick);

    // صف هم‌زمان محدود (حداکثر ۴ دانلود هم‌زمان برای پایداری موبایل)
    let cursor = 0;
    const worker = async () => {
      while (cursor < entries.length) {
        const [key, url] = entries[cursor++];
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
          const res = await fetch(url, { mode: 'cors', signal: controller.signal });
          if (res.ok) {
            const buf = await res.arrayBuffer();
            this.rawBuffers.set(key, buf);
            this.objectUrls.set(key, URL.createObjectURL(new Blob([buf], { type: 'audio/mpeg' })));
          }
        } catch {
          // fallback به URL اصلی در صورت خطای شبکه یا CORS
        } finally {
          clearTimeout(timer);
          tick();
        }
      }
    };

    const workers = Array.from({ length: Math.min(4, entries.length) }, worker);
    await Promise.all([fontsTask, ...workers]);
  }

  async unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC && !this.ctx) {
      this.ctx = new AC();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.voiceGain = this.ctx.createGain();
      this.bgmGain.gain.value = (this.mutedAll || this.mutedBgm) ? 0 : this.bgmBaseVol;
      this.sfxGain.gain.value = this.mutedAll ? 0 : 1;
      this.voiceGain.gain.value = this.mutedAll ? 0 : 1;
      this.bgmGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.voiceGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume().catch(() => {});
    }
  }

  async _getBuffer(key) {
    if (!this.ctx) return null;
    if (this.decodedBuffers.has(key)) return this.decodedBuffers.get(key);
    const raw = this.rawBuffers.get(key);
    if (!raw) return null;
    try {
      const decoded = await this.ctx.decodeAudioData(raw.slice(0));
      this.decodedBuffers.set(key, decoded);
      return decoded;
    } catch {
      return null;
    }
  }

  _src(key) {
    return this.objectUrls.get(key) || this.assets[key];
  }

  async startBgm() {
    if (!this.bgmKey || !this.assets[this.bgmKey]) return;
    this.bgmStarted = true;
    await this.unlock();
    const buf = await this._getBuffer(this.bgmKey);
    if (buf && this.ctx) {
      if (this.bgmSource) {
        try { this.bgmSource.stop(); } catch {}
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(this.bgmGain);
      src.start(0);
      this.bgmSource = src;
      return;
    }
    if (!this.bgmFallback) {
      this.bgmFallback = new Audio(this._src(this.bgmKey));
      this.bgmFallback.loop = true;
    }
    this.bgmFallback.muted = this.mutedAll || this.mutedBgm;
    this.bgmFallback.volume = (this.mutedAll || this.mutedBgm) ? 0 : this.bgmBaseVol;
    if (!this.mutedAll && !this.mutedBgm) {
      this.bgmFallback.play().catch(() => {});
    }
  }

  _duckBgm(duck) {
    const target = (this.mutedAll || this.mutedBgm) ? 0 : (duck ? this.bgmDuckVol : this.bgmBaseVol);
    if (this.bgmGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(this.bgmGain.gain.value, now);
      this.bgmGain.gain.linearRampToValueAtTime(target, now + 0.18);
    }
    if (this.bgmFallback) {
      this.bgmFallback.volume = target;
    }
  }

  async playSfx(key, { vol = 0.75, loop = false } = {}) {
    if (this.mutedAll || !this.assets[key]) return { stop: () => {} };
    const buf = await this._getBuffer(key);
    if (buf && this.ctx) {
      const src = this.ctx.createBufferSource();
      const g = this.ctx.createGain();
      g.gain.value = vol;
      src.buffer = buf;
      src.loop = loop;
      src.connect(g);
      g.connect(this.sfxGain);
      const handle = { stop: () => { try { src.stop(); } catch {} this.activeSfx.delete(handle); } };
      this.activeSfx.add(handle);
      src.onended = () => this.activeSfx.delete(handle);
      src.start(0);
      return handle;
    }
    const a = new Audio(this._src(key));
    a.loop = loop;
    a.volume = vol;
    a.muted = this.mutedAll;
    const handle = { stop: () => { a.pause(); a.currentTime = 0; this.activeSfx.delete(handle); } };
    this.activeSfx.add(handle);
    a.addEventListener('ended', () => this.activeSfx.delete(handle), { once: true });
    a.play().catch(() => {});
    return handle;
  }

  stopAllSfx() {
    for (const h of Array.from(this.activeSfx)) h.stop();
  }

  async playVoice(key, vol = 1.0) {
    if (this.mutedAll || !this.assets[key]) return;
    if (this.currentVoice) this.currentVoice.stop();
    const buf = await this._getBuffer(key);
    if (buf && this.ctx) {
      const src = this.ctx.createBufferSource();
      const g = this.ctx.createGain();
      g.gain.value = vol;
      src.buffer = buf;
      src.connect(g);
      g.connect(this.voiceGain);
      const handle = { stop: () => { try { src.stop(); } catch {} } };
      this.currentVoice = handle;
      this._duckBgm(true);
      src.onended = () => {
        if (this.currentVoice === handle) {
          this.currentVoice = null;
          this._duckBgm(false);
        }
      };
      src.start(0);
      return;
    }
    const v = new Audio(this._src(key));
    v.volume = vol;
    v.muted = this.mutedAll;
    const handle = { stop: () => { v.pause(); v.currentTime = 0; } };
    this.currentVoice = handle;
    this._duckBgm(true);
    const restore = () => {
      if (this.currentVoice === handle) {
        this.currentVoice = null;
        this._duckBgm(false);
      }
    };
    v.addEventListener('ended', restore, { once: true });
    v.addEventListener('error', restore, { once: true });
    v.play().catch(restore);
  }

  playRandomVoice(groupName, keys) {
    if (!keys || !keys.length) return;
    let pool = keys;
    if (keys.length > 1 && this.lastRandom[groupName]) {
      pool = keys.filter(k => k !== this.lastRandom[groupName]);
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.lastRandom[groupName] = chosen;
    this.playVoice(chosen);
  }

  toggleMuteAll() {
    this.mutedAll = !this.mutedAll;
    if (this.mutedAll) {
      if (this.currentVoice) this.currentVoice.stop();
      this.stopAllSfx();
    }
    if (this.ctx) {
      this.sfxGain.gain.value = this.mutedAll ? 0 : 1;
      this.voiceGain.gain.value = this.mutedAll ? 0 : 1;
      this.bgmGain.gain.value = (this.mutedAll || this.mutedBgm) ? 0 : this.bgmBaseVol;
    }
    if (this.bgmFallback) {
      this.bgmFallback.muted = this.mutedAll || this.mutedBgm;
    }
    return this.mutedAll;
  }

  toggleBgm() {
    this.mutedBgm = !this.mutedBgm;
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.value = (this.mutedAll || this.mutedBgm) ? 0 : this.bgmBaseVol;
    }
    if (this.bgmFallback) {
      this.bgmFallback.muted = this.mutedAll || this.mutedBgm;
      if (this.mutedBgm) this.bgmFallback.pause();
      else if (!this.mutedAll && this.bgmStarted) this.bgmFallback.play().catch(() => {});
    }
    return this.mutedBgm;
  }

  bindVisibility() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
        if (this.bgmFallback) this.bgmFallback.pause();
      } else {
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        if (this.bgmFallback && this.bgmStarted && !this.mutedAll && !this.mutedBgm) {
          this.bgmFallback.play().catch(() => {});
        }
      }
    });
  }
}
```
