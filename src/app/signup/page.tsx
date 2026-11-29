import { SignupForm } from "@/features/auth/components/signup-form";
import { SignupHeading } from "./signup-text";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold">Smart Shift Scheduler</h1>
                    <SignupHeading />
                </div>

                <div className="bg-card p-8 rounded-lg shadow">
                    <SignupForm />
                </div>
            </div>
        </div>
    );
}
