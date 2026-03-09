import { MorphingBackground } from '@/components/3d-morphing-background';
import { LoginForm } from '@/components/login-form';

export default function LoginPage() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <MorphingBackground />
      <LoginForm />
    </div>
  );
}
