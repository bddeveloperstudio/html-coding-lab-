const LANG_STAGES = {
  html: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "<", desc: "HTML ট্যাগ লেখার শুরুর চিহ্ন।" },
        { code: "h", desc: "হেডিং ট্যাগ (যেমন h1) লেখার প্রথম অক্ষর।" }
      ]
    },
    {
      name: "ধাপ ২: শুরুর ট্যাগ ও প্যারাগ্রাফ",
      lines: [
        { code: "<h1>", desc: "প্রধান বড় শিরোনাম শুরু করার ট্যাগ।" },
        { code: "<p>", desc: "সাধারণ প্যারাগ্রাফ বা লেখা শুরু করার ট্যাগ।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "<h1>JS SignalCraft</h1>", desc: "পেজের প্রধান শিরোনামে JS SignalCraft দেখায়।" },
        { code: "<p>মালিক: জাকির (Zakir)</p>", desc: "মালিকানার তথ্য একটি প্যারাগ্রাফে দেখায়।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ ওয়েবসাইট কাঠামো",
      lines: [
        { code: "<!DOCTYPE html>", desc: "এটি আধুনিক HTML5 ডকুমেন্ট তা ব্রাউজারকে জানায়।" },
        { code: "<html lang=\"bn\">", desc: "HTML ডকুমেন্ট শুরু করে এবং ভাষা বাংলা নির্ধারণ করে।" },
        { code: "<head><title>JS SignalCraft</title></head>", desc: "পেজের হেড ও ব্রাউজার ট্যাবের শিরোনাম সেট করে।" },
        { code: "<body>", desc: "স্ক্রিনে দৃশ্যমান মূল অংশ শুরু করে।" },
        { code: "  <h1>JS SignalCraft</h1>", desc: "কোম্পানির প্রধান শিরোনাম দেখায়।" },
        { code: "  <p>মালিক: জাকির (Zakir)</p>", desc: "মালিকানার তথ্য দেখায়।" },
        { code: "  <a href=\"legal.html#privacy\">প্রাইভেসি পলিসি</a>", desc: "প্রাইভেসি পলিসি পেজের লিংক যুক্ত করে।" },
        { code: "  <a href=\"legal.html#terms\">টার্মস অ্যান্ড কন্ডিশনস</a>", desc: "টার্মস পেজের লিংক যুক্ত করে।" },
        { code: "</body>", desc: "বডি অংশ এখানে শেষ করে।" },
        { code: "</html>", desc: "সম্পূর্ণ HTML ফাইল এখানে শেষ করে।" }
      ]
    }
  ],
  css: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "b", desc: "body সিলেক্টর লেখার প্রথম অক্ষর।" },
        { code: ".", desc: "CSS-এ ক্লাস (class) বোঝানোর শুরুর চিহ্ন।" }
      ]
    },
    {
      name: "ধাপ ২: সিলেক্টর ও ক্লাস",
      lines: [
        { code: "body", desc: "পুরো পেজের বডি অংশকে টার্গেট করে।" },
        { code: ".card", desc: "card ক্লাসযুক্ত বক্সকে টার্গেট করে।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "body { background: #070b14; }", desc: "পেজের ব্যাকগ্রাউন্ড গাঢ় ডার্ক রঙ করে।" },
        { code: ".card { padding: 16px; }", desc: "কার্ডের ভেতরে ১৬ পিক্সেল ফাঁকা জায়গা দেয়।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ স্টাইল",
      lines: [
        { code: "body { background: #070b14; color: #eef4ff; font-family: sans-serif; }", desc: "ব্যাকগ্রাউন্ড, টেক্সট রঙ ও ফন্ট নির্ধারণ করে।" },
        { code: "header { border-bottom: 1px solid #38bdf8; padding: 12px; }", desc: "হেডারের নিচে বর্ডার ও প্যাডিং যুক্ত করে।" },
        { code: ".card { background: #0f172a; border-radius: 10px; padding: 16px; }", desc: "কার্ডের রঙ, গোলাকার কোণা ও প্যাডিং সেট করে।" },
        { code: "footer a { color: #38bdf8; }", desc: "ফুটারের লিংকগুলোর রঙ সায়ান করে।" }
      ]
    }
  ],
  js: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "c", desc: "const বা console লেখার প্রথম অক্ষর।" },
        { code: "f", desc: "function লেখার প্রথম অক্ষর।" }
      ]
    },
    {
      name: "ধাপ ২: কিওয়ার্ড",
      lines: [
        { code: "const", desc: "পরিবর্তন না হওয়া ভেরিয়েবল ঘোষণা করার কিওয়ার্ড।" },
        { code: "function", desc: "পুনরায় ব্যবহারযোগ্য ফাংশন তৈরির কিওয়ার্ড।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "const brand = \"JS SignalCraft\";", desc: "brand ভেরিয়েবলে JS SignalCraft সংরক্ষণ করে।" },
        { code: "const owner = \"জাকির (Zakir)\";", desc: "owner ভেরিয়েবলে মালিকের নাম সংরক্ষণ করে।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ স্ক্রিপ্ট",
      lines: [
        { code: "const site = { brand: \"JS SignalCraft\", owner: \"জাকির (Zakir)\" };", desc: "কোম্পানি ও মালিকের তথ্য একটি অবজেক্টে রাখে।" },
        { code: "function showBanner() {", desc: "ব্যানার তথ্য ফেরানোর ফাংশন শুরু করে।" },
        { code: "  return `${site.brand} — মালিক: ${site.owner}`;", desc: "কোম্পানি ও মালিকের নাম মিলিয়ে স্ট্রিং রিটার্ন করে।" },
        { code: "}", desc: "ফাংশন ব্লক শেষ করে।" },
        { code: "console.log(showBanner());", desc: "কনসোলে চূড়ান্ত বার্তা প্রিন্ট করে।" }
      ]
    }
  ],
  python: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "b", desc: "brand ভেরিয়েবলের প্রথম অক্ষর।" },
        { code: "d", desc: "def কিওয়ার্ডের প্রথম অক্ষর।" }
      ]
    },
    {
      name: "ধাপ ২: শব্দ ও কিওয়ার্ড",
      lines: [
        { code: "brand", desc: "ব্র্যান্ড নামের ভেরিয়েবল।" },
        { code: "def", desc: "Python-এ ফাংশন তৈরির কিওয়ার্ড।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "brand = \"JS SignalCraft\"", desc: "brand-এ JS SignalCraft অ্যাসাইন করে।" },
        { code: "owner = \"জাকির (Zakir)\"", desc: "owner-এ মালিকের নাম অ্যাসাইন করে।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ প্রোগ্রাম",
      lines: [
        { code: "brand = \"JS SignalCraft\"", desc: "কোম্পানির নাম নির্ধারণ করে।" },
        { code: "owner = \"জাকির (Zakir)\"", desc: "মালিকের নাম নির্ধারণ করে।" },
        { code: "def get_info():", desc: "তথ্য তৈরি করার ফাংশন শুরু করে।" },
        { code: "    return f\"{brand} | মালিক: {owner}\"", desc: "f-string দিয়ে তথ্য রিটার্ন করে।" },
        { code: "print(get_info())", desc: "আউটপুট স্ক্রিনে প্রিন্ট করে।" }
      ]
    }
  ],
  nodejs: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "c", desc: "const লেখার প্রথম অক্ষর।" },
        { code: "r", desc: "require লেখার প্রথম অক্ষর।" }
      ]
    },
    {
      name: "ধাপ ২: মডিউল কিওয়ার্ড",
      lines: [
        { code: "const", desc: "মডিউল রেফারেন্স রাখার ধ্রুবক ভেরিয়েবল।" },
        { code: "require", desc: "Node.js-এর বিল্ট-ইন বা বাহ্যিক মডিউল লোড করে।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "const http = require(\"http\");", desc: "HTTP সার্ভার মডিউল ইমপোর্ট করে।" },
        { code: "const owner = \"জাকির (Zakir)\";", desc: "মালিকের নাম সংরক্ষণ করে।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ সার্ভার কোড",
      lines: [
        { code: "const http = require(\"http\");", desc: "http মডিউল লোড করে।" },
        { code: "const server = http.createServer((req, res) => {", desc: "রিকোয়েস্ট ও রেসপন্স হ্যান্ডেল করার সার্ভার বানায়।" },
        { code: "  res.end(\"JS SignalCraft - মালিক: জাকির (Zakir)\");", desc: "ক্লায়েন্টকে রেসপন্স পাঠিয়ে সংযোগ শেষ করে।" },
        { code: "});", desc: "createServer কল শেষ করে।" },
        { code: "server.listen(3000, () => console.log(\"3000 port active\"));", desc: "৩০০০ পোর্টে সার্ভার চালু করে।" }
      ]
    }
  ],
  php: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "<", desc: "PHP ওপেনিং ট্যাগের শুরুর চিহ্ন।" },
        { code: "$", desc: "PHP ভেরিয়েবলের শুরুর চিহ্ন।" }
      ]
    },
    {
      name: "ধাপ ২: ট্যাগ ও ভেরিয়েবল",
      lines: [
        { code: "<?php", desc: "PHP কোড ব্লক শুরু করে।" },
        { code: "$brand", desc: "ব্র্যান্ড নাম রাখার PHP ভেরিয়েবল।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "<?php", desc: "PHP শুরু করে।" },
        { code: "$brand = \"JS SignalCraft\";", desc: "$brand ভেরিয়েবলে কোম্পানির নাম রাখে।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ PHP কোড",
      lines: [
        { code: "<?php", desc: "PHP স্ক্রিপ্ট শুরু করে।" },
        { code: "$brand = \"JS SignalCraft\";", desc: "কোম্পানির নাম নির্ধারণ করে।" },
        { code: "$owner = \"জাকির (Zakir)\";", desc: "মালিকের নাম নির্ধারণ করে।" },
        { code: "echo $brand . \" — মালিক: \" . $owner;", desc: "ডট (.) অপারেটর দিয়ে লেখা জোড়া লাগিয়ে প্রিন্ট করে।" },
        { code: "?>", desc: "PHP কোড ব্লক শেষ করে।" }
      ]
    }
  ],
  sql: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "C", desc: "CREATE কমান্ডের প্রথম অক্ষর।" },
        { code: "S", desc: "SELECT কমান্ডের প্রথম অক্ষর।" }
      ]
    },
    {
      name: "ধাপ ২: SQL কিওয়ার্ড",
      lines: [
        { code: "CREATE", desc: "ডাটাবেস টেবিল বা অবজেক্ট তৈরির কমান্ড।" },
        { code: "SELECT", desc: "টেবিল থেকে ডেটা পড়ার কমান্ড।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "CREATE TABLE site_info (id INT);", desc: "id কলামসহ site_info টেবিল তৈরি করে।" },
        { code: "SELECT * FROM site_info;", desc: "site_info টেবিলের সব তথ্য দেখায়।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ SQL কোড",
      lines: [
        { code: "CREATE TABLE site_info (", desc: "site_info টেবিল তৈরি শুরু করে।" },
        { code: "  id INT PRIMARY KEY,", desc: "প্রাইমারি কি হিসেবে id নির্ধারণ করে।" },
        { code: "  brand VARCHAR(100),", desc: "ব্র্যান্ড নামের কলাম যুক্ত করে।" },
        { code: "  owner VARCHAR(100)", desc: "মালিকের নামের কলাম যুক্ত করে।" },
        { code: ");", desc: "টেবিল কাঠামো শেষ করে।" },
        { code: "INSERT INTO site_info VALUES (1, 'JS SignalCraft', 'জাকির (Zakir)');", desc: "টেবিলে নতুন রেকর্ড যুক্ত করে।" }
      ]
    }
  ],
  json: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "{", desc: "JSON অবজেক্ট শুরু করার ব্রেস।" },
        { code: "\"", desc: "JSON-এ কি বা স্ট্রিং শুরুর ডাবল কোট।" }
      ]
    },
    {
      name: "ধাপ ২: কি ও ব্র্যাকেট",
      lines: [
        { code: "{", desc: "অবজেক্ট শুরু।" },
        { code: "  \"brand\"", desc: "brand কি (key) নির্দেশ করে।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "{", desc: "JSON অবজেক্ট শুরু।" },
        { code: "  \"brand\": \"JS SignalCraft\",", desc: "brand কি-এর মান JS SignalCraft সেট করে।" },
        { code: "}", desc: "JSON অবজেক্ট শেষ।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ JSON ডেটা",
      lines: [
        { code: "{", desc: "মূল JSON অবজেক্ট শুরু করে।" },
        { code: "  \"brand\": \"JS SignalCraft\",", desc: "কোম্পানির নাম সংরক্ষণ করে।" },
        { code: "  \"owner\": \"জাকির (Zakir)\",", desc: "মালিকের নাম সংরক্ষণ করে।" },
        { code: "  \"privacy\": \"legal.html#privacy\",", desc: "প্রাইভেসি পলিসি লিংক সংরক্ষণ করে।" },
        { code: "  \"terms\": \"legal.html#terms\"", desc: "টার্মস লিংক সংরক্ষণ করে।" },
        { code: "}", desc: "মূল JSON অবজেক্ট শেষ করে।" }
      ]
    }
  ],
  ts: [
    {
      name: "ধাপ ১: ১ অক্ষর দিয়ে শুরু",
      lines: [
        { code: "i", desc: "interface কিওয়ার্ডের প্রথম অক্ষর।" },
        { code: "c", desc: "const কিওয়ার্ডের প্রথম অক্ষর।" }
      ]
    },
    {
      name: "ধাপ ২: TypeScript কিওয়ার্ড",
      lines: [
        { code: "interface", desc: "অবজেক্টের টাইপ কাঠামো নির্ধারণ করে।" },
        { code: "const", desc: "ধ্রুবক ভেরিয়েবল তৈরি করে।" }
      ]
    },
    {
      name: "ধাপ ৩: ছোট লাইন",
      lines: [
        { code: "interface SiteOwner { name: string; }", desc: "name অবশ্যই string হতে হবে—এমন টাইপ বানায়।" },
        { code: "const owner: string = \"জাকির (Zakir)\";", desc: "string টাইপসহ মালিকের নাম রাখে।" }
      ]
    },
    {
      name: "ধাপ ৪: সম্পূর্ণ TypeScript কোড",
      lines: [
        { code: "interface BrandConfig {", desc: "BrandConfig ইন্টারফেস শুরু করে।" },
        { code: "  brand: string;", desc: "brand প্রপার্টির টাইপ string নির্ধারণ করে।" },
        { code: "  owner: string;", desc: "owner প্রপার্টির টাইপ string নির্ধারণ করে।" },
        { code: "}", desc: "ইন্টারফেস শেষ করে।" },
        { code: "const cfg: BrandConfig = { brand: \"JS SignalCraft\", owner: \"জাকির (Zakir)\" };", desc: "ইন্টারফেস অনুযায়ী ভ্যালিড অবজেক্ট তৈরি করে।" },
        { code: "console.log(`${cfg.brand} — ${cfg.owner}`);", desc: "কনসোলে ব্র্যান্ড ও মালিকের তথ্য দেখায়।" }
      ]
    }
  ]
};