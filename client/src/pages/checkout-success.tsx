import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CheckoutSuccess() {
  const [, navigate] = useLocation();
  const searchParams = useSearch();
  const [isVerifying, setIsVerifying] = useState(true);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verifyCheckout = async () => {
      const params = new URLSearchParams(searchParams);
      const sessionId = params.get("session_id");

      if (sessionId) {
        try {
          const response = await fetch(`/api/checkout/success?session_id=${sessionId}`);
          if (response.ok) {
            setVerified(true);
          }
        } catch (error) {
          console.error("Verification error:", error);
        }
      }
      setIsVerifying(false);
    };

    verifyCheckout();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow flex items-center justify-center pt-24 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <Card className="text-center">
              <CardHeader className="pb-4">
                {isVerifying ? (
                  <div className="mx-auto mb-4">
                    <Loader2 className="h-16 w-16 text-primary animate-spin" />
                  </div>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="mx-auto mb-4 w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center"
                  >
                    <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400" />
                  </motion.div>
                )}
                <CardTitle className="text-2xl">
                  {isVerifying ? "Verifying Payment..." : "Payment Successful!"}
                </CardTitle>
                <CardDescription className="text-base">
                  {isVerifying
                    ? "Please wait while we confirm your subscription"
                    : "Welcome to Luzza! Your subscription is now active."}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!isVerifying && verified && (
                  <>
                    <p className="text-muted-foreground">
                      Thank you for choosing Luzza. You can now access all the features of your plan.
                    </p>
                    <div className="space-y-3">
                      <Button
                        size="lg"
                        className="w-full"
                        onClick={() => navigate("/app")}
                        data-testid="button-go-dashboard"
                      >
                        Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full"
                        onClick={() => navigate("/")}
                        data-testid="button-go-home"
                      >
                        Back to Home
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
