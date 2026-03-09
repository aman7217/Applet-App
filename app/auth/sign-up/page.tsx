import { MorphingBackground } from '@/components/3d-morphing-background';
import { SignUpForm } from '@/components/signup-form';

export default function SignUpPage() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <MorphingBackground />
      <SignUpForm />
    </div>
  );
}
