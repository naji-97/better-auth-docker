import React from 'react'
import { Button } from '../ui/button'
import { Icons } from './AuthIcon'
import { signIn } from '@/utils/auth-client';

export function SocialButtons() {
    async function handleSignInWithProvider(provider: "google" | "github") {
        await signIn.social({ provider });
    }

  return (
      <div className="mt-6 grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" onClick={() => handleSignInWithProvider("google")}>
              <Icons.google />
              <span>Google</span>
          </Button>
          <Button type="button" variant="outline" onClick={() => handleSignInWithProvider("github")}>
              <Icons.gitHub />
              <span>Github</span>
          </Button>
      </div>
  )
}

export default SocialButtons
