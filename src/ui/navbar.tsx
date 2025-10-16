import Image from 'next/image';
import Link from 'next/link';
import { Session } from 'next-auth';
import React from 'react';
import { signOutAction } from '@/lib/auth-actions';
import { theme } from '@/styles/theme';

import '@/utils/fontButterfly.css';

// Composant LoginButton
function LoginButton() {
  return (
    <Link href="/sign-in">
      <button
        className={`rounded-xl bg-gradient-to-r ${theme.colors.accent.apprendre.primary} px-5 py-3 font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:from-emerald-600 hover:to-teal-600 hover:shadow-emerald-500/40 focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none`}
      >
        Se connecter
      </button>
    </Link>
  );
}

// Composant LogoutButton
function LogoutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="rounded-xl bg-gradient-to-r from-red-500 to-pink-500 px-5 py-3 font-semibold text-white shadow-lg shadow-red-500/30 transition-all duration-300 hover:from-red-600 hover:to-pink-600 hover:shadow-red-500/40 focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none"
      >
        Se déconnecter
      </button>
    </form>
  );
}

// Define a User type or interface
interface UserProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

function User({ user }: UserProps) {
  return (
    <div className="flex items-center space-x-3">
      <div className="flex flex-col text-right">
        <span className={`text-sm font-medium ${theme.colors.text.primary}`}>
          {user?.name || user?.email}
        </span>
        <span className={`text-xs ${theme.colors.text.muted}`}>Connecté</span>
      </div>
      {user?.image && (
        <Image
          src={user.image}
          alt="Photo de profil"
          width={40}
          height={40}
          className="rounded-full ring-2 ring-slate-600 ring-offset-2 ring-offset-slate-900"
        />
      )}
    </div>
  );
}

interface NavbarProps {
  session: Session | null;
}

export default function Navbar({ session }: NavbarProps) {
  const user = session?.user;

  return (
    <nav className="border-b border-slate-700/50 bg-slate-900/80 py-4 text-slate-200 shadow-xl backdrop-blur-lg">
      <div className="mx-auto flex flex-row items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-6 lg:justify-start">
          {/* mobile - Logo uniquement */}
          <div className="block lg:hidden">
            <Image
              src="/favicon.ico"
              width={35}
              height={35}
              alt="Icone de stylo"
              className="rounded-full"
            />
          </div>
          {/* desktop - Logo + titre */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <Image
              src="/favicon.ico"
              width={50}
              height={50}
              alt="Icone de stylo"
              className="rounded-full"
            />
            <Link href="/">
              <h1 className="text-3xl text-[min(7vw,2.5rem)] leading-tight font-bold text-white transition-all duration-300 hover:text-emerald-400">
                Categorise
              </h1>
            </Link>
          </div>
          {/* mobile - titre seul */}
          <div className="block lg:hidden">
            <Link href="/">
              <h1 className="text-2xl leading-tight font-bold text-white transition-all duration-300 hover:text-emerald-400">
                Categorise
              </h1>
            </Link>
          </div>
        </div>

        {/* Navigation mobile */}
        <div className="block lg:hidden">
          <div className="flex items-center space-x-2">
            {user ? (
              <>
                <User user={user} />
                <LogoutButton />
              </>
            ) : (
              <LoginButton />
            )}
          </div>
        </div>

        {/* Navigation desktop */}
        <div className="hidden lg:block">
          <div className="flex items-center space-x-4">
            <Link href="/contact">
              <button className="rounded-xl bg-slate-700/50 px-5 py-3 font-semibold text-slate-200 shadow-lg backdrop-blur transition-all duration-300 hover:bg-slate-600/50 hover:text-white focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none">
                Contact
              </button>
            </Link>
            {user ? (
              <>
                <User user={user} />
                <LogoutButton />
              </>
            ) : (
              <LoginButton />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
