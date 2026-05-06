import { useState } from "react";
import { ChevronDown, ChevronRight, Play, Upload, Cpu, FileText, Download, CheckCircle, Phone, Mail } from "lucide-react";

const NAV_LINKS = ["首页", "产品功能", "成功案例", "行业", "客户案例", "帮助中心"];

const FEATURES = [
  "招标文件解析", "一键生成标书", "智能审核修改", "管理要素提取",
  "资质管理", "多人协作", "版本对比", "数据安全",
];

const STEPS = [
  { num: "01", icon: Upload, title: "上传文件", desc: "上传招标文件、PDF、Word等多种格式均可支持" },
  { num: "02", icon: Cpu, title: "AI解析", desc: "智能识别招标要求、评分标准、资质条件等关键信息" },
  { num: "03", icon: FileText, title: "生成初稿", desc: "基于企业历史标书和行业模板，自动生成高质量初稿" },
  { num: "04", icon: Download, title: "审核导出", desc: "智能校验合规性，一键导出Word/PDF格式文件" },
];

const INDUSTRIES = [
  { title: "工程建设", desc: "施工总承包、专业分包标书一键生成" },
  { title: "政府采购", desc: "政采云平台对接，合规性智能校验" },
  { title: "医疗设备", desc: "医疗器械参数对比，技术标精准匹配" },
  { title: "信息化项目", desc: "IT项目方案、软件开发标书智能生成" },
  { title: "咨询服务", desc: "咨询方案、实施计划智能撰写" },
];

const STATS = [
  { value: "10万+", label: "服务企业数量" },
  { value: "98%", label: "客户满意度" },
  { value: "70%", label: "节省标书时间" },
  { value: "7×24", label: "安全保障" },
];

const CLIENTS = ["中国建筑", "中国铁建", "POWERCHINA", "中交集团", "上海建工"];

const PLANS = [
  {
    name: "基础版",
    price: "199",
    period: "/月",
    desc: "适合小型企业和个人用户",
    features: ["5个项目/月", "基础模板库", "标准AI解析", "邮件支持", "基础数据安全"],
    cta: "免费试用",
    highlight: false,
  },
  {
    name: "专业版",
    price: "699",
    period: "/月",
    desc: "适合中型企业，功能全面",
    features: ["30个项目/月", "专业模板库", "高级AI解析", "专属客服", "高级数据加密", "多人协作", "版本管理"],
    cta: "免费试用",
    highlight: true,
  },
  {
    name: "企业版",
    price: "定制价格",
    period: "",
    desc: "适合大型企业，专属定制",
    features: ["无限项目", "专属模板定制", "私有化部署", "专属技术支持", "企业级安全", "API接入", "数据迁移服务"],
    cta: "立即咨询",
    highlight: false,
  },
];

const FAQS = [
  { q: "标书AI支持哪些文件格式的招标文件？", a: "支持PDF、Word（.doc/.docx）、Excel等主流格式，也支持扫描件OCR识别。" },
  { q: "生成的标书内容是否可以二次编辑？", a: "可以。生成的初稿支持在线编辑，也可以导出为Word格式后在本地编辑。" },
  { q: "我的招标文件数据安全吗？", a: "我们采用银行级加密传输和存储，所有文件仅用于生成您的标书，不会共享给第三方。" },
  { q: "是否支持团队多人协作？", a: "专业版及以上支持多人同时在线协作编辑，并有完整的权限管理和版本历史功能。" },
];

const font = { fontFamily: "'Noto Sans SC', sans-serif" };

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">标</span>
            </div>
            <span className="font-bold text-foreground text-lg" style={font}>标书 AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link, i) => (
              <a key={link} href="#"
                className={`text-sm transition-colors ${i === 0 ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
                style={font}>{link}</a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm text-foreground hover:text-primary transition-colors px-4 py-2" style={font}>免费注册</button>
          <button className="text-sm bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors" style={font}>立即登录</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-16 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 min-h-[560px] flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4" style={font}>
            让AI替你<br />高效写标书
          </h1>
          <p className="text-blue-100 text-base leading-relaxed mb-8 max-w-md" style={font}>
            上传招标文件，AI分析理解需求，智能生成结构化投标书，提升中标率
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors text-sm" style={font}>
              免费生成
            </button>
            <button className="border border-white/40 text-white font-medium px-6 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm flex items-center gap-2" style={font}>
              <Play className="w-4 h-4" />观看演示
            </button>
          </div>
          <p className="text-blue-200 text-xs mt-4" style={font}>无需信用卡 · 注册即可免费试用 · 全程数据加密</p>
        </div>
        <div className="hidden lg:block">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
            <div className="grid grid-cols-4 gap-4 mb-6">
              {[{ val: "32", label: "今日生成" }, { val: "8", label: "审核中" }, { val: "5", label: "已中标" }, { val: "19", label: "项目总数" }].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-2xl font-black text-white">{item.val}</div>
                  <div className="text-blue-200 text-xs mt-1" style={font}>{item.label}</div>
                </div>
              ))}
            </div>
            <div className="bg-white/10 rounded-xl p-4 mb-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-sm font-medium" style={font}>上传招标文件</span>
                <span className="text-green-300 text-xs" style={font}>✓ 已完成</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full">
                <div className="h-2 bg-green-400 rounded-full w-full" />
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-sm font-medium" style={font}>生成第三章 【解决方案】</span>
                <span className="text-yellow-300 text-xs" style={font}>生成中...</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full">
                <div className="h-2 bg-yellow-400 rounded-full w-2/3" />
              </div>
              <p className="text-blue-200 text-xs mt-2 leading-relaxed" style={font}>
                AI正在根据招标要求生成技术方案章节，包含系统架构、实施计划、团队配置...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const [active, setActive] = useState(0);
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-black text-center text-foreground mb-3" style={font}>核心功能，助力标书创作全流程智能化</h2>
        <p className="text-center text-muted-foreground text-sm mb-10" style={font}>从解析招标文件到生成完整标书，全程AI辅助</p>
        <div className="flex flex-wrap justify-center gap-2">
          {FEATURES.map((f, i) => (
            <button key={f} onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${active === i ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-accent"}`}
              style={font}>{f}</button>
          ))}
        </div>
        <div className="mt-10 bg-muted rounded-2xl p-8 min-h-[200px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Cpu className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-foreground text-lg mb-2" style={font}>{FEATURES[active]}</h3>
            <p className="text-muted-foreground text-sm max-w-sm" style={font}>
              AI驱动的{FEATURES[active]}功能，帮助企业显著提升投标效率和中标概率
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-black text-center text-foreground mb-3" style={font}>标书制作流程，仅需4步</h2>
        <p className="text-center text-muted-foreground text-sm mb-14" style={font}>从上传文件到完整标书，最快30分钟完成</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <div key={step.num} className="relative">
              <div className="bg-white rounded-2xl p-6 h-full border border-border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-3xl font-black text-primary/20">{step.num}</span>
                </div>
                <h3 className="font-bold text-foreground mb-2" style={font}>{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed" style={font}>{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                  <ChevronRight className="w-6 h-6 text-primary/40" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-black text-center text-foreground mb-3" style={font}>行业解决方案</h2>
        <p className="text-center text-muted-foreground text-sm mb-12" style={font}>覆盖主流行业，专属模板和规则引擎</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {INDUSTRIES.map((ind) => (
            <div key={ind.title}
              className="group border border-border rounded-xl p-5 hover:border-primary hover:bg-accent transition-all cursor-pointer">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-1 text-sm" style={font}>{ind.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed" style={font}>{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl lg:text-5xl font-black text-white mb-2">{s.value}</div>
              <div className="text-blue-200 text-sm" style={font}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/20 pt-12">
          <p className="text-center text-blue-200 text-sm mb-8" style={font}>他们都在用标书AI</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {CLIENTS.map((c) => (
              <div key={c} className="bg-white/10 rounded-lg px-6 py-3 text-white font-medium text-sm hover:bg-white/20 transition-colors" style={font}>
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-black text-center text-foreground mb-3" style={font}>灵活定价，满足不同阶段需求</h2>
        <p className="text-center text-muted-foreground text-sm mb-14" style={font}>所有套餐均包含核心AI功能，按需选择</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan) => (
            <div key={plan.name}
              className={`rounded-2xl p-7 border-2 relative ${plan.highlight ? "border-primary bg-primary text-white shadow-xl shadow-primary/20 scale-105" : "border-border bg-white"}`}>
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full" style={font}>
                  推荐
                </div>
              )}
              <h3 className={`font-bold text-lg mb-1 ${plan.highlight ? "text-white" : "text-foreground"}`} style={font}>{plan.name}</h3>
              <p className={`text-xs mb-4 ${plan.highlight ? "text-blue-200" : "text-muted-foreground"}`} style={font}>{plan.desc}</p>
              <div className="flex items-end gap-1 mb-6">
                {plan.period ? (
                  <>
                    <span className={`text-sm ${plan.highlight ? "text-blue-200" : "text-muted-foreground"}`}>¥</span>
                    <span className={`text-4xl font-black ${plan.highlight ? "text-white" : "text-foreground"}`}>{plan.price}</span>
                    <span className={`text-sm pb-1 ${plan.highlight ? "text-blue-200" : "text-muted-foreground"}`} style={font}>{plan.period}</span>
                  </>
                ) : (
                  <span className={`text-2xl font-black ${plan.highlight ? "text-white" : "text-foreground"}`} style={font}>{plan.price}</span>
                )}
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? "text-blue-200" : "text-primary"}`} />
                    <span className={`text-sm ${plan.highlight ? "text-blue-100" : "text-muted-foreground"}`} style={font}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${plan.highlight ? "bg-white text-primary hover:bg-blue-50" : "bg-primary text-white hover:bg-blue-700"}`}
                style={font}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-black text-center text-foreground mb-12" style={font}>常见问题</h2>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-border overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left">
                <span className="font-medium text-foreground text-sm" style={font}>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-4">
                  <p className="text-muted-foreground text-sm leading-relaxed" style={font}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl lg:text-3xl font-black text-white mb-4" style={font}>
          立即体验标书AI，让投标更简单、中标更容易
        </h2>
        <p className="text-blue-200 text-sm mb-8" style={font}>已有10万+企业用标书AI提升竞标效率</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button className="bg-white text-primary font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors text-sm" style={font}>免费生成</button>
          <button className="border border-white/40 text-white font-medium px-8 py-3 rounded-xl hover:bg-white/10 transition-colors text-sm" style={font}>联系销售</button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">标</span>
              </div>
              <span className="text-white font-bold" style={font}>标书 AI</span>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed" style={font}>用AI技术赋能标书制作，让每家企业都能高效投标</p>
          </div>
          {[
            { title: "产品", links: ["功能介绍", "行业方案", "定价", "更新日志"] },
            { title: "公司", links: ["关于我们", "成功案例", "合作伙伴", "加入我们"] },
            { title: "支持", links: ["帮助中心", "操作教程", "API文档", "联系我们"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-3" style={font}>{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 text-xs hover:text-white transition-colors" style={font}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-gray-400 text-xs">
            <span className="flex items-center gap-1"><Phone className="w-3 h-3" />400-888-1234</span>
            <span className="flex items-center gap-1"><Mail className="w-3 h-3" />hello@biaoai.com</span>
          </div>
          <p className="text-gray-500 text-xs" style={font}>© 2024 标书AI · 沪ICP备2024XXXXXX号</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background" style={font}>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Process />
        <Industries />
        <Stats />
        <Pricing />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
