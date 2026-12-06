"use client";

import React from "react";
import { motion } from "motion/react";

export type FoodMood = "critical" | "soon" | "fresh" | "frozen" | "neutral";

interface FoodAvatarProps {
  emoji: string;
  name?: string;
  mood?: FoodMood;
  size?: "sm" | "md" | "lg" | "hero";
  surface?: "white" | "subtle";
  interactive?: boolean;
  showShadow?: boolean;
  className?: string;
}

// Deterministic quirky natural angle per food item so emojis never feel stiffly robotic
function getNaturalTilt(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  const angles = [-7, -4, 4, 7, -5, 5, -3, 6];
  return angles[hash % angles.length];
}

export function getFoodMoodMessage(
  daysLeft: number,
  zone: "refrigerated" | "frozen"
): string {
  if (zone === "frozen") return "Chilling nicely in the freezer.";
  if (daysLeft <= 1) return "Use me today — I'm on my last day!";
  if (daysLeft <= 2) return "Eat me soon while I'm still happy.";
  if (daysLeft <= 5) return "Looking fresh for the next few days.";
  return "Feeling fresh and ready whenever you are.";
}

export function FoodAvatar({
  emoji,
  name = "",
  mood = "neutral",
  size = "md",
  surface = "white",
  interactive = true,
  showShadow = false,
  className = "",
}: FoodAvatarProps) {
  const baseTilt = getNaturalTilt(name || emoji);

  const sizeConfig = {
    sm: {
      box: "w-7 h-7",
      emoji: "text-[15px]",
      doodle: "w-3 h-3 -top-0.5 -right-0.5",
    },
    md: {
      box: "w-9 h-9",
      emoji: "text-[18px]",
      doodle: "w-3.5 h-3.5 -top-0.5 -right-0.5",
    },
    lg: {
      box: "w-11 h-11",
      emoji: "text-[23px]",
      doodle: "w-4 h-4 -top-0.5 -right-0.5",
    },
    hero: {
      box: "w-16 h-16",
      emoji: "text-[34px]",
      doodle: "w-5 h-5 -top-1 -right-0.5",
    },
  }[size];

  const surfaceCls = surface === "subtle" ? "bg-[#F6F7F5]" : "bg-white";

  // Expressive idle motion linked directly to food freshness mood
  const getIdleAnimate = () => {
    if (mood === "critical") {
      // Gentle nervous shiver bursts ("drink/eat me today!")
      return {
        rotate: [
          baseTilt,
          baseTilt - 7,
          baseTilt + 7,
          baseTilt - 5,
          baseTilt + 5,
          baseTilt,
          baseTilt,
        ],
        y: [0, -1, 0, -1, 0, 0, 0],
      };
    }
    if (mood === "soon") {
      // Polite curious head-tilt ("hey, don't forget me")
      return {
        rotate: [baseTilt, baseTilt - 6, baseTilt + 4, baseTilt],
        y: [0, -1.5, 0, 0],
      };
    }
    if (mood === "frozen") {
      // Slow cozy chill float
      return {
        rotate: [baseTilt, baseTilt + 3, baseTilt],
        y: [0, -1.2, 0],
      };
    }
    if (size === "hero") {
      // Soft lively hover-float on hero detail views
      return {
        rotate: [baseTilt, baseTilt + 4, baseTilt - 2, baseTilt],
        y: [0, -3, 0, 0],
      };
    }
    return {
      rotate: baseTilt,
      y: 0,
    };
  };

  const getIdleTransition = () => {
    if (mood === "critical") {
      return {
        duration: 2.6,
        repeat: Infinity,
        ease: "easeInOut" as const,
        times: [0, 0.08, 0.16, 0.24, 0.32, 0.42, 1],
      };
    }
    if (mood === "soon") {
      return {
        duration: 3.6,
        repeat: Infinity,
        ease: "easeInOut" as const,
      };
    }
    if (mood === "frozen") {
      return {
        duration: 4.5,
        repeat: Infinity,
        ease: "easeInOut" as const,
      };
    }
    if (size === "hero") {
      return {
        duration: 3.2,
        repeat: Infinity,
        ease: "easeInOut" as const,
      };
    }
    return { duration: 0.2 };
  };

  return (
    <motion.div
      whileHover={interactive ? { scale: 1.07 } : undefined}
      whileTap={interactive ? { scale: 0.88 } : undefined}
      transition={{ type: "spring", stiffness: 460, damping: 20 }}
      className={`relative ${sizeConfig.box} rounded-full ${surfaceCls} flex items-center justify-center shrink-0 select-none ${className}`}
    >
      {/* Animated expressive emoji */}
      <motion.span
        animate={getIdleAnimate()}
        transition={getIdleTransition()}
        whileTap={
          interactive
            ? {
                scale: 0.82,
                rotate: baseTilt > 0 ? -14 : 14,
              }
            : undefined
        }
        className={`${sizeConfig.emoji} leading-none inline-block will-change-transform`}
      >
        {emoji}
      </motion.span>

      {/* Subtle breathing ground shadow for hero avatars */}
      {showShadow && (
        <motion.span
          aria-hidden="true"
          animate={{ scaleX: [1, 0.82, 1], opacity: [0.16, 0.08, 0.16] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1.5 w-7 h-1.5 rounded-full bg-[#141715] blur-[1.5px] pointer-events-none"
        />
      )}

      {/* Handcrafted minimal line-art mood micro-doodles (matching Welcome sprout ink grammar) */}
      {mood === "critical" && (
        <motion.svg
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          animate={{ opacity: [0.45, 1, 0.45], scale: [0.92, 1.08, 0.92] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute ${sizeConfig.doodle} pointer-events-none`}
        >
          {/* Two tiny comic-style nervous shiver ticks in coral red */}
          <path
            d="M4.5 9.5 L7.5 3.5 M10.5 12.5 L14.5 8"
            stroke="#D6453A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </motion.svg>
      )}

      {mood === "soon" && (
        <motion.svg
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          animate={{ opacity: [0.45, 0.95, 0.45], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute ${sizeConfig.doodle} pointer-events-none`}
        >
          {/* Two polite playful tilt motion arcs in calm charcoal */}
          <path
            d="M5 9.5 C5.8 7, 7 5.2, 8.8 4 M10.8 12.5 C12.4 11.2, 13.6 10, 14.8 8.8"
            stroke="#5C615B"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </motion.svg>
      )}

      {mood === "fresh" && (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className={`absolute ${sizeConfig.doodle} pointer-events-none`}
        >
          {/* Tiny fresh sage 4-point sparkle */}
          <path
            d="M9 2.5 C9.4 6.2, 11.8 8.6, 15.5 9 C11.8 9.4, 9.4 11.8, 9 15.5 C8.6 11.8, 6.2 9.4, 2.5 9 C6.2 8.6, 8.6 6.2, 9 2.5 Z"
            fill="#7FB053"
          />
        </svg>
      )}

      {mood === "frozen" && (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className={`absolute ${sizeConfig.doodle} pointer-events-none`}
        >
          {/* Minimalist muted frost star */}
          <path
            d="M9 3.5 V14.5 M4.2 6.2 L13.8 11.8 M13.8 6.2 L4.2 11.8"
            stroke="#A5ACA6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </motion.div>
  );
}
