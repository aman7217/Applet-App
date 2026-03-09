import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-cyan-500 to-yellow-500 bg-clip-text text-transparent">
            applet
          </h1>
          <div className="flex gap-4">
            <Link
              href="/auth/login"
              className="px-6 py-2 text-foreground hover:text-primary transition"
            >
              Sign In
            </Link>
            <Link
              href="/auth/sign-up"
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Connect & Share with <span className="bg-gradient-to-r from-pink-500 via-cyan-500 to-yellow-500 bg-clip-text text-transparent">Ease</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Applet is a simple, intuitive social media platform where you can share your thoughts, connect with friends, and explore amazing content.
            </p>
          </div>

          <div className="flex gap-4 justify-center mb-16 flex-wrap">
            <Link
              href="/auth/sign-up"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
            >
              Create Account
            </Link>
            <Link
              href="/auth/login"
              className="px-8 py-3 border border-border rounded-lg font-semibold hover:bg-card transition"
            >
              Sign In
            </Link>
          </div>

          {/* Feature Preview */}
          <div className="bg-gradient-to-b from-primary/20 to-transparent rounded-2xl p-12 border border-primary/20 backdrop-blur">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="text-4xl">📱</div>
                <h3 className="text-xl font-semibold">Simple Interface</h3>
                <p className="text-muted-foreground">Clean and intuitive design that's easy to use for everyone</p>
              </div>
              <div className="space-y-3">
                <div className="text-4xl">🌟</div>
                <h3 className="text-xl font-semibold">Share & Connect</h3>
                <p className="text-muted-foreground">Post your thoughts and connect with people who share your interests</p>
              </div>
              <div className="space-y-3">
                <div className="text-4xl">💬</div>
                <h3 className="text-xl font-semibold">Direct Messaging</h3>
                <p className="text-muted-foreground">Send messages and chat directly with your friends</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Everything You Need to Stay Connected
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-background rounded-xl border border-border">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <span className="text-2xl">📸</span> Posts & Stories
              </h3>
              <p className="text-muted-foreground">
                Share photos, videos, and updates with your followers. Post to your feed and keep your story updated daily.
              </p>
            </div>

            <div className="p-8 bg-background rounded-xl border border-border">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <span className="text-2xl">👥</span> Follow & Connect
              </h3>
              <p className="text-muted-foreground">
                Follow friends and creators you love. See their updates in your personalized feed and stay in the loop.
              </p>
            </div>

            <div className="p-8 bg-background rounded-xl border border-border">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <span className="text-2xl">💬</span> Real-time Chat
              </h3>
              <p className="text-muted-foreground">
                Message anyone directly and have instant conversations. Keep your connections close with direct messaging.
              </p>
            </div>

            <div className="p-8 bg-background rounded-xl border border-border">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <span className="text-2xl">🔔</span> Notifications
              </h3>
              <p className="text-muted-foreground">
                Get notified when people like your posts, comment, or follow you. Never miss important updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Create your account today and start connecting with people around the world.
          </p>
          <Link
            href="/auth/sign-up"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">applet</h4>
              <p className="text-muted-foreground text-sm">
                Simple social media for modern life
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition">Features</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Pricing</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Security</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition">About</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Terms</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Cookies</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Applet. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
