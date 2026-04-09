"use client";

import { usePrivy } from "@privy-io/react-auth";
import { Shield, Lock, ArrowRight, EyeOff, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ConnectScreen() {
  const { login } = usePrivy();

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[var(--blue)]/[0.03] blur-[100px] pointer-events-none" />

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-xl w-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-[var(--blue)] flex items-center justify-center shadow-lg shadow-primary/15">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-muted-foreground tracking-wide">
              SOLROUTER
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
            DeFi intelligence
            <br />
            <span className="text-primary">no one can read.</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-md mb-8 leading-relaxed">
            Research tokens, audit wallets, discover alpha — with prompts
            encrypted before they leave your device.
          </p>

          <Button onClick={login} size="lg" className="gap-3 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30">
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Connect a Solana wallet or sign in with email
          </p>

          <div className="mt-10 md:mt-14 space-y-3">
            <Card className="bg-card/50 border-border">
              <CardContent className="flex items-start gap-4 p-4">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Lock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-0.5">Client-side encryption</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Arcium RescueCipher encrypts your prompts with X25519 key exchange before they leave the browser.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border">
              <CardContent className="flex items-start gap-4 p-4">
                <div className="w-8 h-8 rounded-lg bg-[var(--green)]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <EyeOff className="w-4 h-4 text-[var(--green)]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-0.5">TEE-isolated inference</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    AWS Nitro Trusted Execution Environment. Decryption and AI inference happen inside hardware no one can inspect.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border">
              <CardContent className="flex items-start gap-4 p-4">
                <div className="w-8 h-8 rounded-lg bg-[var(--blue)]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Eye className="w-4 h-4 text-[var(--blue)]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-0.5">Your alpha stays yours</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Token research, wallet audits, trading signals — no third party sees what you ask or what you learn.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="text-center py-6 px-4">
        <p className="text-xs text-muted-foreground">
          Powered by SolRouter · Encrypted by Arcium · Secured by AWS Nitro TEE
        </p>
      </div>
    </div>
  );
}
