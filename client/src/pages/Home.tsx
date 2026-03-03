import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Code2, Zap, Users, Shield, TrendingUp, Mail, Linkedin, Github } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * Design Philosophy: Modern B2B SaaS with Premium Feel
 * - Deep blue primary (#1e3a8a) + clean white
 * - Typography: Bold display fonts + readable body
 * - Spacing: Generous whitespace for premium feel
 * - Animations: Subtle transitions and hover effects
 */

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("感谢您的咨询！我们将在24小时内联系您。");
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">Precision Tech</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-gray-900 transition">服务</a>
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition">关于</a>
            <a href="#cases" className="text-gray-600 hover:text-gray-900 transition">案例</a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 transition">联系</a>
          </div>
          <Button className="bg-blue-700 hover:bg-blue-800">获取咨询</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663376059377/TZXiKcYdvjCXtXgmdyBeez/hero-bg-A3KbeHknAdheFL2nePjKAk.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative container py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              高确定性交付 <span className="text-blue-700">× AI 赋能</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              为澳洲中小企业提供精品软件解决方案。10年开发经验 + 5年项目管理，确保每个项目按时、按质、按预算交付。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-700 hover:bg-blue-800 text-white">
                立即咨询 <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300 text-gray-900">
                查看案例
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-28 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">核心服务</h2>
            <p className="text-xl text-gray-600">精准解决澳洲企业的数字化痛点</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* AI Automation */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div
                className="h-48 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663376059377/TZXiKcYdvjCXtXgmdyBeez/ai-automation-card-NjZF6y4PyH3ZUs9QiH4mRT.webp')`,
                }}
              />
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-6 h-6 text-teal-500" />
                  <CardTitle>AI 业务流程自动化</CardTitle>
                </div>
                <CardDescription>2-8周快速交付</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">智能体工作流（Agentic Workflows）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">RPA + LLM 深度集成</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">2026年隐私法合规</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">可量化的ROI</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full mt-4">了解更多</Button>
              </CardContent>
            </Card>

            {/* Low-Code + Custom */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div
                className="h-48 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663376059377/TZXiKcYdvjCXtXgmdyBeez/low-code-card-4hJRVpciKiWgZgnH7seZ6a.webp')`,
                }}
              />
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Code2 className="w-6 h-6 text-emerald-500" />
                  <CardTitle>低代码 + 高级定制</CardTitle>
                </div>
                <CardDescription>成本降低50%，速度提升2倍</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">混合开发模式</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">快速MVP验证</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">复杂系统集成</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">灵活迭代与扩展</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full mt-4">了解更多</Button>
              </CardContent>
            </Card>

            {/* Modernization */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div
                className="h-48 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663376059377/TZXiKcYdvjCXtXgmdyBeez/modernization-card-DwuwhV2F3AJmhRuqL2cfy4.webp')`,
                }}
              />
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-amber-500" />
                  <CardTitle>遗留系统现代化</CardTitle>
                </div>
                <CardDescription>平稳过渡，风险最小化</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">渐进式现代化</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">API优先架构</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">数据迁移与验证</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">业务连续性保障</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full mt-4">了解更多</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">为什么选择我们</h2>
              <p className="text-lg text-gray-600 mb-8">
                我们不仅是开发者，更是您的技术合伙人。我们承诺高确定性的交付，以及对澳洲本地市场的深刻理解。
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Shield className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">15年行业经验</h3>
                    <p className="text-gray-600">10年开发 + 5年项目管理，确保高质量交付</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Users className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">澳洲本地团队</h3>
                    <p className="text-gray-600">深刻理解隐私法、数据主权等本地合规要求</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <TrendingUp className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">透明化协作</h3>
                    <p className="text-gray-600">实时项目管理，每周进度汇报，无隐性成本</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-12">
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-3xl font-bold text-blue-700 mb-2">2-8周</div>
                  <p className="text-gray-600">AI自动化项目交付周期</p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-3xl font-bold text-blue-700 mb-2">50%</div>
                  <p className="text-gray-600">低代码开发成本降低</p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-3xl font-bold text-blue-700 mb-2">100%</div>
                  <p className="text-gray-600">隐私法合规保障</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="cases" className="py-20 md:py-28 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">成功案例</h2>
            <p className="text-xl text-gray-600">我们为澳洲企业创造的实际成果</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "金融科技公司 - 合规自动化",
                description: "通过AI驱动的合规检查流程，将审核时间从2天降至2小时，同时确保100%符合2026年隐私法要求。",
                metrics: ["审核时间 -96%", "成本节省 $150k/年", "零合规风险"],
              },
              {
                title: "医疗服务提供商 - 患者数据管理",
                description: "使用低代码平台 + 定制集成，快速构建HIPAA合规的患者数据管理系统，3周内上线。",
                metrics: ["交付周期 3周", "成本节省 $80k", "患者满意度 +45%"],
              },
              {
                title: "电商初创 - MVP快速验证",
                description: "通过混合低代码开发，4周内完成MVP并获得首批用户。后续通过定制优化，实现日订单量翻倍。",
                metrics: ["MVP周期 4周", "首月用户 500+", "订单量 +200%"],
              },
              {
                title: "制造业企业 - 供应链优化",
                description: "集成ERP系统与AI预测模型，实现供应链自动化。库存成本降低，交付准时率提升至98%。",
                metrics: ["库存成本 -35%", "准时率 98%", "效率提升 3倍"],
              },
            ].map((caseStudy, idx) => (
              <Card key={idx} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{caseStudy.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{caseStudy.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {caseStudy.metrics.map((metric, i) => (
                      <span key={i} className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {metric}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">开始您的数字化之旅</h2>
              <p className="text-xl text-gray-600">
                让我们为您的企业设计精准的技术解决方案。填写下方表单，我们将在24小时内联系您。
              </p>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>咨询表单</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">姓名</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      placeholder="您的姓名"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">邮箱</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      placeholder="您的邮箱"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">项目描述</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      rows={4}
                      placeholder="请简要描述您的项目需求..."
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white"
                  >
                    {isSubmitting ? "提交中..." : "提交咨询"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-white">Precision Tech</span>
              </div>
              <p className="text-sm">为澳洲企业提供精品软件解决方案</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">服务</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">AI自动化</a></li>
                <li><a href="#" className="hover:text-white transition">低代码开发</a></li>
                <li><a href="#" className="hover:text-white transition">系统现代化</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">公司</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">关于我们</a></li>
                <li><a href="#" className="hover:text-white transition">案例研究</a></li>
                <li><a href="#" className="hover:text-white transition">博客</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">联系</h3>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition"><Mail className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition"><Github className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Precision Tech Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
