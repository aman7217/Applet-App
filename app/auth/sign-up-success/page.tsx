import Link from 'next/link';

export default function SignUpSuccess() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-card rounded-2xl border border-border p-8 text-center">
          <div className="text-6xl mb-6">✅</div>
          
          <h1 className="text-3xl font-bold text-foreground mb-3">Welcome!</h1>
          
          <p className="text-muted-foreground mb-6">
            Your account has been created successfully. Check your email to confirm your email address and get started.
          </p>

          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6">
            <p className="text-sm text-foreground">
              A confirmation link has been sent to your email address. Click it to activate your account.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-muted-foreground">Once confirmed, you can sign in to your account.</p>
            <Link
              href="/auth/login"
              className="inline-block w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
            >
              Go to Sign In
            </Link>
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            Didn't receive the email? Check your spam folder or contact support.
          </p>
        </div>
      </div>
    </div>
  );
}
