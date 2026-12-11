const LANG_STAGES = {
  html: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["<h", "<p>"] },
    { name: "ধাপ ২: ছোট ট্যাগ ও লাইন", lines: ["<h1>JS SignalCraft</h1>", "<p>মালিক: জাকির</p>"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ ওয়েবসাইট কাঠামো",
      lines: [
        "<!DOCTYPE html>",
        "<html lang=\"bn\">",
        "<head><title>JS SignalCraft</title></head>",
        "<body>",
        "  <h1>JS SignalCraft</h1>",
        "  <p>মালিক: জাকির (Zakir)</p>",
        "  <a href=\"legal.html#privacy\">প্রাইভেসি পলিসি</a>",
        "  <a href=\"legal.html#terms\">টার্মস</a>",
        "</body>",
        "</html>"
      ]
    }
  ],
  css: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["bo", ".c"] },
    { name: "ধাপ ২: আস্তে আস্তে লাইন", lines: ["body { background: #070b14; }", ".card { padding: 16px; }"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ স্টাইল",
      lines: [
        "body { background: #070b14; color: #e6edf7; font-family: sans-serif; }",
        "header { border-bottom: 1px solid #38bdf8; padding: 12px; }",
        ".card { background: #0f172a; border-radius: 10px; padding: 16px; margin: 12px 0; }",
        "footer { font-size: 13px; opacity: 0.85; }"
      ]
    }
  ],
  js: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["co", "fu"] },
    { name: "ধাপ ২: ছোট লাইন", lines: ["const brand = \"JS SignalCraft\";", "const owner = \"জাকির\";"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ স্ক্রিপ্ট",
      lines: [
        "const site = { brand: \"JS SignalCraft\", owner: \"জাকির (Zakir)\" };",
        "function showWelcome() {",
        "  return `${site.brand} — মালিক: ${site.owner}`;",
        "}",
        "console.log(showWelcome());"
      ]
    }
  ],
  python: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["br", "de"] },
    { name: "ধাপ ২: ছোট লাইন", lines: ["brand = \"JS SignalCraft\"", "owner = \"জাকির (Zakir)\""] },
    {
      name: "ধাপ ৩: সম্পূর্ণ প্রোগ্রাম",
      lines: [
        "brand = \"JS SignalCraft\"",
        "owner = \"জাকির (Zakir)\"",
        "def get_info():",
        "    return f\"{brand} | মালিক: {owner}\"",
        "print(get_info())"
      ]
    }
  ],
  nodejs: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["co", "ht"] },
    { name: "ধাপ ২: ছোট লাইন", lines: ["const http = require(\"http\");", "const brand = \"JS SignalCraft\";"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ সার্ভার কোড",
      lines: [
        "const http = require(\"http\");",
        "const server = http.createServer((req, res) => {",
        "  res.end(\"JS SignalCraft - মালিক: জাকির (Zakir)\");",
        "});",
        "server.listen(3000, () => console.log(\"Server running on 3000\"));"
      ]
    }
  ],
  php: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["<?", "$b"] },
    { name: "ধাপ ২: ছোট লাইন", lines: ["<?php", "$brand = \"JS SignalCraft\";", "$owner = \"জাকির (Zakir)\";"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ PHP কোড",
      lines: [
        "<?php",
        "$brand = \"JS SignalCraft\";",
        "$owner = \"জাকির (Zakir)\";",
        "function siteBanner($name, $admin) {",
        "  return \"স্বাগতম \" . $name . \" | মালিক: \" . $admin;",
        "}",
        "echo siteBanner($brand, $owner);",
        "?>"
      ]
    }
  ],
  sql: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["CR", "SE"] },
    { name: "ধাপ ২: ছোট লাইন", lines: ["CREATE TABLE site_info (id INT);", "SELECT * FROM site_info;"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ SQL কোড",
      lines: [
        "CREATE TABLE site_info (",
        "  id INT PRIMARY KEY,",
        "  brand VARCHAR(100),",
        "  owner VARCHAR(100)",
        ");",
        "INSERT INTO site_info VALUES (1, 'JS SignalCraft', 'জাকির (Zakir)');",
        "SELECT brand, owner FROM site_info;"
      ]
    }
  ],
  json: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["{", "\"b"] },
    { name: "ধাপ ২: ছোট লাইন", lines: ["{", "  \"brand\": \"JS SignalCraft\",", "  \"owner\": \"জাকির (Zakir)\"", "}"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ JSON ডেটা",
      lines: [
        "{",
        "  \"brand\": \"JS SignalCraft\",",
        "  \"owner\": \"জাকির (Zakir)\",",
        "  \"legal\": {",
        "    \"privacy\": \"legal.html#privacy\",",
        "    \"terms\": \"legal.html#terms\"",
        "  }",
        "}"
      ]
    }
  ],
  ts: [
    { name: "ধাপ ১: শুরুর অক্ষর", lines: ["in", "co"] },
    { name: "ধাপ ২: ছোট লাইন", lines: ["interface SiteInfo { brand: string; }", "const owner: string = \"জাকির (Zakir)\";"] },
    {
      name: "ধাপ ৩: সম্পূর্ণ TypeScript কোড",
      lines: [
        "interface SiteInfo {",
        "  brand: string;",
        "  owner: string;",
        "}",
        "const info: SiteInfo = { brand: \"JS SignalCraft\", owner: \"জাকির (Zakir)\" };",
        "function formatInfo(data: SiteInfo): string {",
        "  return `${data.brand} — মালিক: ${data.owner}`;",
        "}",
        "console.log(formatInfo(info));"
      ]
    }
  ]
};