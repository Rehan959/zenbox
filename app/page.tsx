import { auth } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Mail, Zap, Shield, Users, Star } from "lucide-react";

export default async function Home() {
  const session = await auth();

  // If user is already authenticated, redirect to dashboard
  if (session?.user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="container py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground rounded-lg p-2">
            <Mail className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold">ZenBox</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth/signin">
            <Button variant="outline" className="border border-border text-foreground">Sign In</Button>
          </Link>
          <Link href="/auth/signin">
            <Button className="bg-primary text-primary-foreground hover:opacity-90">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-primary/20 text-primary border border-primary/30 px-4 py-1">Email Reimagined</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Organize Your Emails Like <span className="text-primary">Notion</span>, Navigate Like <span className="text-primary">Zero</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            ZenBox transforms your chaotic inbox into a clean, organized workspace. Focus on what matters with our intuitive email management system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/auth/signin">
              <Button size="lg" className="px-8 py-3 text-base bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/30">
                Start Free Trial
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="px-8 py-3 text-base border-2 border-primary text-primary hover:bg-primary/10">
                Learn More
              </Button>
            </Link>
          </div>

          <div className="rounded-xl overflow-hidden backdrop-blur-xl bg-card/20 border border-primary/20 shadow-2xl shadow-primary/10 max-w-4xl mx-auto">
            <div className="bg-primary/10 p-4 border-b border-primary/20 flex items-center">
              <div className="flex gap-2 mr-3">
                <div className="w-3 h-3 rounded-full bg-primary/50"></div>
                <div className="w-3 h-3 rounded-full bg-primary/50"></div>
                <div className="w-3 h-3 rounded-full bg-primary/50"></div>
              </div>
              <div className="text-sm text-muted-foreground truncate">zenbox.app/dashboard</div>
            </div>
            <div className="aspect-video bg-gradient-to-br from-primary/5 to-card/10 flex items-center justify-center p-8">
              <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <Zap className="h-4 w-4 text-primary" />
                      </div>
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Instantly process and organize your emails</p>
                  </CardContent>
                </Card>

                <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <Shield className="h-4 w-4 text-primary" />
                      </div>
                      Secure
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Enterprise-grade security for your data</p>
                  </CardContent>
                </Card>

                <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      Team Focused
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Collaborate seamlessly with team members</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section id="features" className="mt-24 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Designed for Modern Professionals</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              ZenBox combines the simplicity of Zero Mail with the organizational power of Notion to create the perfect email experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
              <CardHeader>
                <div className="bg-primary/20 p-3 rounded-lg w-fit mb-4">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>Clean interface that loads instantly, saving you precious time.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
              <CardHeader>
                <div className="bg-primary/20 p-3 rounded-lg w-fit mb-4">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Intuitive Organization</CardTitle>
                <CardDescription>Organize emails with labels, folders, and custom views just like Notion.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
              <CardHeader>
                <div className="bg-primary/20 p-3 rounded-lg w-fit mb-4">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Privacy Focused</CardTitle>
                <CardDescription>Your data stays secure with end-to-end encryption and strict privacy controls.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
              <CardHeader>
                <div className="bg-primary/20 p-3 rounded-lg w-fit mb-4">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Smart Filtering</CardTitle>
                <CardDescription>Automatically categorize and organize your emails with smart filters.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
              <CardHeader>
                <div className="bg-primary/20 p-3 rounded-lg w-fit mb-4">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Team Collaboration</CardTitle>
                <CardDescription>Share labels, assign emails, and collaborate with your team effortlessly.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10">
              <CardHeader>
                <div className="bg-primary/20 p-3 rounded-lg w-fit mb-4">
                  <Star className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Focus Mode</CardTitle>
                <CardDescription>Eliminate distractions and focus solely on your most important emails.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="mt-24 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Trusted by Professionals Worldwide</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied users who have transformed their email experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/20 border-2 border-dashed rounded-xl w-16 h-16" />
                <div>
                  <h3 className="font-semibold text-foreground">Sarah Johnson</h3>
                  <p className="text-sm text-muted-foreground">Product Manager</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                "ZenBox has completely changed how I manage my inbox. The Notion-like organization features are a game-changer for productivity."
              </p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                ))}
              </div>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/20 border-2 border-dashed rounded-xl w-16 h-16" />
                <div>
                  <h3 className="font-semibold text-foreground">Michael Chen</h3>
                  <p className="text-sm text-muted-foreground">Software Engineer</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                "The clean interface and intuitive workflow make email management effortless. I've saved hours each week since switching."
              </p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                ))}
              </div>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/20 border-2 border-dashed rounded-xl w-16 h-16" />
                <div>
                  <h3 className="font-semibold text-foreground">Elena Rodriguez</h3>
                  <p className="text-sm text-muted-foreground">Marketing Director</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                "Our entire team adopted ZenBox after our trial. The collaboration features and shared labels have improved our communication significantly."
              </p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="mt-24 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that works best for you and your team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10 p-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Free</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold">$0</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">Perfect for getting started</p>

                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Up to 500 emails/month</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Basic organization tools</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Single account</span>
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-muted-foreground/30 mr-2" />
                    <span className="line-through">Team collaboration</span>
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-muted-foreground/30 mr-2" />
                    <span className="line-through">Advanced filters</span>
                  </li>
                </ul>

                <Link href="/auth/signin">
                  <Button variant="outline" className="w-full border-2 border-primary text-primary hover:bg-primary/10">Get Started</Button>
                </Link>
              </div>
            </Card>

            <Card className="border-2 border-primary shadow-xl shadow-primary/20 bg-card/80 backdrop-blur-sm p-6 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm">
                Most Popular
              </div>
              <div className="text-center pt-4">
                <h3 className="text-xl font-semibold mb-2">Professional</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold">$9</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">For individuals and small teams</p>

                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Unlimited emails</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Advanced organization tools</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Up to 5 team members</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Advanced filters & rules</span>
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-muted-foreground/30 mr-2" />
                    <span className="line-through">Priority support</span>
                  </li>
                </ul>

                <Link href="/auth/signin">
                  <Button className="w-full bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/30">Start Free Trial</Button>
                </Link>
              </div>
            </Card>

            <Card className="border border-primary/20 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10 p-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Team</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold">$19</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">For growing organizations</p>

                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Unlimited emails</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Advanced organization tools</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Up to 20 team members</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Advanced filters & rules</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span>Priority support</span>
                  </li>
                </ul>

                <Link href="/auth/signin">
                  <Button variant="outline" className="w-full border-2 border-primary text-primary hover:bg-primary/10">Contact Sales</Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-24 py-16 rounded-2xl border border-primary/20 bg-card/30 backdrop-blur-xl shadow-2xl shadow-primary/10 max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Email?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of professionals who have revolutionized their inbox management with ZenBox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signin">
                <Button size="lg" className="px-8 py-3 bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/30">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button size="lg" variant="outline" className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary/10">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="container py-8 mt-16 border-t border-primary/20">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="bg-primary text-primary-foreground rounded-lg p-2">
              <Mail className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">ZenBox</span>
          </div>
          <div className="flex gap-6">
            <Link href="/#pricing" className="text-muted-foreground hover:text-primary">Pricing</Link>
            <Link href="#features" className="text-muted-foreground hover:text-primary">Features</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">About</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">Contact</Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4 md:mt-0">© {new Date().getFullYear()} ZenBox. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
