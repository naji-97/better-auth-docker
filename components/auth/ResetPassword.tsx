 "use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { AppLogoIcon } from "./AppLogoIcon";
import { useState } from "react";

import { authClient } from "@/utils/auth-client";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";

export default function ResetPassword() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const searchParams = useSearchParams();
    const token = searchParams.get("token") as string;
    const router = useRouter();
    // Handle form submission
     async function onSubmit(e: { preventDefault: () => void }) {
            e.preventDefault();
            if (password !== confirmPassword) {
                toast.error("Passwords do not match.");
                return;
            }
            setIsLoading(true);
            const { data, error } = await authClient.resetPassword({
                newPassword: password, // required
                token, // required
            });
            if (error) {
                toast.error(error.message);
            }else {
                toast.success("password reset! You can now log in.");
                router.push("/login");
                console.log(data);
                


            }
    
    
            
                
        }
        

    return (
        <section className="flex min-h-screen bg-zinc-50 px-4 py-16 md:py-32 dark:bg-transparent">
            <form
                action=""
                    onSubmit={onSubmit}
                className="bg-muted m-auto h-fit w-full max-w-sm overflow-hidden rounded-[calc(var(--radius)+.125rem)] border shadow-md shadow-zinc-950/5 dark:[--color-muted:var(--color-zinc-900)]"
            >
                <div className="bg-card -m-px rounded-[calc(var(--radius)+.125rem)] border p-8 pb-6">
                    <div>
                        <Link href="/" aria-label="go home">
                            <AppLogoIcon className="h-10 fill-current text-black sm:h-12" />
                        </Link>
                        <h1 className="mb-1 mt-4 text-xl font-semibold">
                            Recover Password
                        </h1>
                        <p className="text-sm">Enter your email to receive a reset link</p>
                    </div>

                    <div className="mt-6 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="block text-sm">
                                Password
                            </Label>
                            <Input
                                type="password"
                                required
                                name="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="block text-sm">
                                Confirm Password
                            </Label>
                            <Input
                                type="password"
                                required
                                name="res-password"
                                id="res-password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>

                        <Button className="w-full" >{isLoading ? "Sending..." : "Submit"}</Button>
                    </div>

                    
                </div>

                <div className="p-3">
                    <p className="text-accent-foreground text-center text-sm">
                        Remembered your password?
                        <Button asChild variant="link" className="px-2">
                            <Link href="/preview/login/two">Log in</Link>
                        </Button>
                    </p>
                </div>
            </form>
        </section>
    );
}


