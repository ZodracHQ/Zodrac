import { createStore, useStore } from "./api.ts";

const en = {
  home: "Home", timeline: "Timeline", today: "Today", tasks: "Tasks", archive: "Archive", settings: "Settings",
  search: "Search", tags: "Tags", menu: "Menu", close: "Close", cancel: "Cancel", save: "Save", saved: "Saved", more: "Show more",
  undo: "Undo", retry: "Try again", loading: "Loading", back: "Back", account: "Account menu",
  signIn: "Sign in", signUp: "Create account", signOut: "Sign out", name: "Name", email: "Email", password: "Password",
  passwordHint: "At least 12 characters", firstAccount: "This is the first account, so it will own this Zodrac.",
  haveAccount: "I already have an account", noAccount: "Create an account",
  thoughts: "Any thoughts?", onlyMe: "Only me", newPost: "New post", upToDate: "You are up to date.",
  emptyFeed: "Write anything here. You can sort it out later, or never.", nothingFound: "Nothing found.",
  clearFilter: "Clear filter", previousMonth: "Previous month", nextMonth: "Next month", postsOn: "Posts",
  edit: "Edit", edited: "edited", hide: "Move to archive", show: "Bring back", hidden: "Moved to the archive.", shown: "Back in the timeline.",
  erase: "Erase for good", eraseTitle: "Erase this post?",
  eraseText: "The words are removed from every version, from search, and from the tasks made from them. This cannot be undone. The tasks themselves stay. Copies in older backups go when those backups are deleted.",
  options: "Options", reply: "Reply", replies: "Replies", writeReply: "Write a reply", openPost: "Open post",
  versions: "Earlier versions", version: "Version", emptyArchive: "The archive is empty.",
  makeTask: "Make a task", makeTaskFrom: "Make a task from the selected words", fromWords: "From these words",
  title: "Title", firstStep: "First small step", firstStepHint: "Something you could do in two minutes", details: "Details",
  doOn: "Do on", dueOn: "Due on", importance: "Importance", levels: ["Normal", "A little", "Important", "Very important"],
  noDateNote: "Without a date, it comes back by itself.", taskMade: "Task made.",
  now: "Now", nothingNow: "Nothing needs you right now.", promised: "For today", cameBack: "Back for a look",
  cameBackNote: "These have no date. Pick an answer, or leave them for another day.",
  answerToday: "Today", answerLater: "Not now", answerLetGo: "Let go",
  waitingTurn: "Still waiting for a turn", undated: "Tasks without a date", oldest: "Oldest, in days",
  reasons: {
    due_passed: "The due date has passed", due_today: "Due today", planned_today: "You planned it for today",
    planned_earlier: "You planned it for an earlier day", check_in: "Time to check in", came_back: "It has no date, so it came back",
  },
  status: { live: "All open", open: "Open", waiting: "Waiting", resting: "Resting", done: "Done", let_go: "Let go" },
  addTask: "Add a task", add: "Add", noTasks: "No tasks here.", comesBack: "Back", ready: "Ready for a look", due: "Due", planned: "Planned",
  markDone: "Mark as done", reopen: "Open again", done: "Done.", letGo: "Let go. You can bring it back at any time.", later: "It will come back.",
  movedToday: "Moved to today.", reopened: "Open again.", waitFor: "Wait for someone", checkIn: "Check in on", undone: "Put back as it was.",
  subtasks: "Smaller tasks", addSubtask: "Add a smaller task", source: "Where it came from", sourceErased: "The source was erased.",
  partOf: "Part of a bigger task",
  timeZone: "Time zone", returnSlot: "Undated tasks that come back each day", language: "Language", yourData: "Your data",
  exportNote: "Everything you wrote, in one file that can be read without Zodrac.", export: "Download my data",
  changePassword: "Change password", currentPassword: "Current password", newPassword: "New password",
  passwordChanged: "Password changed. Other devices were signed out.",
  errors: {
    offline: "The server cannot be reached. What you wrote is still here.",
    changed: "This changed somewhere else. Load the page again before saving.",
    too_many: "Too many attempts. Wait a little, then try again.",
    INVALID_EMAIL_OR_PASSWORD: "The email or password is not right.",
    INVALID_PASSWORD: "The current password is not right.",
    PASSWORD_TOO_SHORT: "The password needs at least 12 characters.",
    not_found: "This does not exist, or you cannot see it.",
  } as Record<string, string>,
};

const ar: typeof en = {
  home: "الرئيسية", timeline: "اليوميات", today: "النهارده", tasks: "المهام", archive: "الأرشيف", settings: "الإعدادات",
  search: "بحث", tags: "التاجات", menu: "القائمة", close: "إغلاق", cancel: "إلغاء", save: "حفظ", saved: "اتحفظ", more: "اعرض المزيد",
  undo: "تراجع", retry: "حاول تاني", loading: "بيحمّل", back: "رجوع", account: "قائمة الحساب",
  signIn: "دخول", signUp: "إنشاء حساب", signOut: "خروج", name: "الاسم", email: "الإيميل", password: "كلمة السر",
  passwordHint: "12 حرف على الأقل", firstAccount: "ده أول حساب، فهيبقى صاحب نسخة Zodrac دي.",
  haveAccount: "عندي حساب", noAccount: "إنشاء حساب",
  thoughts: "بتفكر في إيه؟", onlyMe: "أنا بس", newPost: "بوست جديد", upToDate: "كده شفت كل حاجة.",
  emptyFeed: "اكتب أي حاجة هنا. رتّبها بعدين، أو سيبها زي ما هي.", nothingFound: "مفيش نتايج.",
  clearFilter: "شيل الفلتر", previousMonth: "الشهر اللي فات", nextMonth: "الشهر الجاي", postsOn: "بوستات",
  edit: "تعديل", edited: "اتعدّل", hide: "انقل للأرشيف", show: "رجّعه", hidden: "اتنقل للأرشيف.", shown: "رجع لليوميات.",
  erase: "مسح نهائي", eraseTitle: "تمسح البوست ده؟",
  eraseText: "الكلام هيتمسح من كل النسخ ومن البحث ومن المهام اللي اتعملت منه، ومش هينفع ترجّعه. المهام نفسها هتفضل. والنسخ الاحتياطية القديمة هيفضل فيها لحد ما تتمسح.",
  options: "خيارات", reply: "رد", replies: "الردود", writeReply: "اكتب رد", openPost: "افتح البوست",
  versions: "النسخ القديمة", version: "نسخة", emptyArchive: "الأرشيف فاضي.",
  makeTask: "اعمل مهمة", makeTaskFrom: "اعمل مهمة من الكلام المحدد", fromWords: "من الكلام ده",
  title: "العنوان", firstStep: "أول خطوة صغيرة", firstStepHint: "حاجة تخلص في دقيقتين", details: "تفاصيل",
  doOn: "هعملها يوم", dueOn: "آخر ميعاد", importance: "الأهمية", levels: ["عادية", "شوية", "مهمة", "مهمة جدًا"],
  noDateNote: "لو من غير تاريخ، هترجعلك لوحدها.", taskMade: "المهمة اتعملت.",
  now: "دلوقتي", nothingNow: "مفيش حاجة محتاجاك دلوقتي.", promised: "بتاعة النهارده", cameBack: "رجعت عشان تبص عليها",
  cameBackNote: "دي من غير تاريخ. اختار رد، أو سيبها ليوم تاني.",
  answerToday: "النهارده", answerLater: "مش دلوقتي", answerLetGo: "سيبها خالص",
  waitingTurn: "لسه مستنية دورها", undated: "مهام من غير تاريخ", oldest: "أقدم واحدة، بالأيام",
  reasons: {
    due_passed: "آخر ميعاد فات", due_today: "آخر ميعاد النهارده", planned_today: "خططت تعملها النهارده",
    planned_earlier: "خططت تعملها في يوم فات", check_in: "وقت تتابعها", came_back: "من غير تاريخ، فرجعتلك",
  },
  status: { live: "كل المفتوح", open: "مفتوحة", waiting: "مستنية حد", resting: "بترتاح", done: "خلصت", let_go: "سبتها" },
  addTask: "ضيف مهمة", add: "إضافة", noTasks: "مفيش مهام هنا.", comesBack: "ترجع", ready: "جاهزة تبص عليها", due: "آخر ميعاد", planned: "مخطط لها",
  markDone: "خلصت", reopen: "افتحها تاني", done: "خلصت.", letGo: "سبتها. تقدر ترجّعها في أي وقت.", later: "هترجعلك تاني.",
  movedToday: "بقت النهارده.", reopened: "اتفتحت تاني.", waitFor: "مستني حد", checkIn: "أتابعها يوم", undone: "رجعت زي ما كانت.",
  subtasks: "مهام أصغر", addSubtask: "ضيف مهمة أصغر", source: "جاية منين", sourceErased: "المصدر اتمسح.",
  partOf: "جزء من مهمة أكبر",
  timeZone: "المنطقة الزمنية", returnSlot: "كام مهمة من غير تاريخ ترجع كل يوم", language: "اللغة", yourData: "بياناتك",
  exportNote: "كل اللي كتبته في ملف واحد، يتقري من غير Zodrac.", export: "نزّل بياناتي",
  changePassword: "تغيير كلمة السر", currentPassword: "كلمة السر الحالية", newPassword: "كلمة السر الجديدة",
  passwordChanged: "كلمة السر اتغيرت، والأجهزة التانية خرجت.",
  errors: {
    offline: "مش قادر أوصل للسيرفر. اللي كتبته لسه موجود.",
    changed: "ده اتغير من مكان تاني. حمّل الصفحة من جديد قبل الحفظ.",
    too_many: "محاولات كتير. استنى شوية وحاول تاني.",
    INVALID_EMAIL_OR_PASSWORD: "الإيميل أو كلمة السر غلط.",
    INVALID_PASSWORD: "كلمة السر الحالية غلط.",
    PASSWORD_TOO_SHORT: "كلمة السر لازم 12 حرف على الأقل.",
    not_found: "ده مش موجود، أو مش متاح ليك.",
  },
};

export type Language = "en" | "ar";
const saved = localStorage.getItem("zodrac.language");
const language = createStore<Language>(
  saved === "ar" || saved === "en" ? saved : navigator.language.startsWith("ar") ? "ar" : "en",
);

function apply() {
  document.documentElement.lang = language.get();
  document.documentElement.dir = language.get() === "ar" ? "rtl" : "ltr";
}
apply();

export function setLanguage(next: Language) {
  localStorage.setItem("zodrac.language", next);
  language.set(next);
  apply();
}

export function useText() {
  const current = useStore(language);
  const t = current === "ar" ? ar : en;
  const locale = current === "ar" ? "ar-EG-u-nu-latn" : "en";
  return {
    t,
    language: current,
    locale,
    errorText: (error: { code: string; message: string }) => t.errors[error.code] ?? error.message,
    /** A calendar day, such as 5 Jan. */
    dayText: (day: string) => {
      const sameYear = day.slice(0, 4) === String(new Date().getFullYear());
      return new Intl.DateTimeFormat(locale, {
        timeZone: "UTC",
        month: "short",
        day: "numeric",
        ...(sameYear ? {} : { year: "numeric" }),
      }).format(new Date(`${day}T00:00:00Z`));
    },
    /** How long ago something was, in the words a person would use. */
    agoText: (time: string) => {
      const seconds = (Date.parse(time) - Date.now()) / 1000;
      const relative = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
      if (seconds > -60) return relative.format(0, "second");
      if (seconds > -3600) return relative.format(Math.round(seconds / 60), "minute");
      if (seconds > -86_400) return relative.format(Math.round(seconds / 3600), "hour");
      if (seconds > -7 * 86_400) return relative.format(Math.round(seconds / 86_400), "day");
      return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(time));
    },
  };
}
