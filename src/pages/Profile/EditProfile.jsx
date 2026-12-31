import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import {
  ChevronLeft,
  Camera,
  Globe,
  Code2,
  Briefcase,
  GraduationCap,
  Loader2,
  Trash2,
  Sparkles,
} from "lucide-react";

import { useProfile } from "./hooks/useProfile";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),

  username: z
    .string()
    .min(3, "At least 3 characters")
    .regex(
      /^[a-z0-9_.]+$/i,
      "Letters, numbers, underscores, and dots only"
    ),

  headline: z
    .string()
    .max(50, "Keep it under 50 characters")
    .optional()
    .or(z.literal("")),

  bio: z
    .string()
    .max(280, "Keep it under 280 characters")
    .optional(),

  website: z
    .string()
    .url("Enter a full URL")
    .optional()
    .or(z.literal("")),

  github: z.string().optional(),

  linkedin: z.string().optional(),

  college: z.string().optional(),
});

const DEFAULT_VALUES = {
  name: "",
  username: "",
  headline: "",
  bio: "",
  website: "",
  github: "",
  linkedin: "",
  college: "",
};

const PASSION_PRESETS = [
  "Developer",
  "Tester",
  "Full Stack Dev",
  "Frontend Dev",
  "Backend Dev",
  "DevOps Engineer",
  "UI/UX Designer",
  "Mobile Dev",
  "Data Scientist",
  "Student",
];

const LINK_FIELDS = [
  {
    name: "website",
    label: "Website",
    icon: Globe,
    placeholder: "https://yourdomain.dev",
  },
  {
    name: "github",
    label: "GitHub",
    icon: Code2,
    placeholder: "github.com/username",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    icon: Briefcase,
    placeholder: "linkedin.com/in/username",
  },
  {
    name: "college",
    label: "College / University",
    icon: GraduationCap,
    placeholder: "e.g. MIT",
  },
];

const getInitials = (val = "") =>
  val
    .trim()
    .charAt(0)
    .toUpperCase() || "U";

export default function EditProfile() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isSetupUsername = searchParams.get("setupUsername") === "true";
  const fileInputRef = useRef(null);
  const usernameInputRef = useRef(null);

  const {
    profile,
    isLoading,
    updateProfile,
    uploadAvatar,
    removeAvatar,
    isUpdating,
    isUploadingAvatar,
    isRemovingAvatar,
  } = useProfile();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  const currentHeadline = watch("headline");

  // Sync profile data with the form.
  useEffect(() => {
    if (!profile) return;

    reset({
      name: profile.name || "",
      username: profile.username || "",
      headline: profile.headline || "",
      bio: profile.bio || "",
      website: profile.website || "",
      github: profile.github || "",
      linkedin: profile.linkedin || "",
      college: profile.college || "",
    });

    if (isSetupUsername && usernameInputRef.current) {
      setTimeout(() => {
        usernameInputRef.current?.focus();
      }, 100);
    }
  }, [profile, reset, isSetupUsername]);

  const onSubmit = async (data) => {
    try {
      const cleanData = {
        ...data,
        name: data.name?.trim(),
        username: data.username ? data.username.toLowerCase().trim() : undefined,
      };
      await updateProfile(cleanData);

      toast.success(
        isSetupUsername
          ? "Username set successfully! Welcome to DevTackle! 🚀"
          : "Profile updated successfully"
      );
      navigate(isSetupUsername ? "/explore" : "/profile");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update profile"
      );
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG or WebP images are allowed");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be smaller than 2MB");
      event.target.value = "";
      return;
    }

    try {
      await uploadAvatar(file);
      toast.success("Profile photo updated");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to upload profile photo"
      );
    } finally {
      event.target.value = "";
    }
  };

  const handleRemoveAvatar = async () => {
    if (!profile?.avatar?.url) return;

    try {
      await removeAvatar();
      toast.success("Profile photo removed");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to remove profile photo"
      );
    }
  };

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>Edit Profile — DevTackle</title>
        </Helmet>

        <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8 animate-pulse">
          {/* Back button skeleton */}
          <div className="mb-4 h-7 w-28 rounded-full bg-stone-200 dark:bg-slate-800" />

          {/* Heading skeleton */}
          <div className="mb-5 h-8 w-36 rounded-xl bg-stone-200 dark:bg-slate-800" />

          {/* Form card skeleton */}
          <div className="space-y-6 rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-6 shadow-sm">
            {/* Avatar section skeleton */}
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 rounded-2xl bg-stone-200 dark:bg-slate-800" />
              <div className="space-y-2">
                <div className="h-4 w-24 rounded-lg bg-stone-200 dark:bg-slate-800" />
                <div className="h-3 w-40 rounded-lg bg-stone-100 dark:bg-slate-800/60" />
              </div>
            </div>

            {/* Name + Username skeleton */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="h-4 w-20 rounded-lg bg-stone-200 dark:bg-slate-800" />
                <div className="h-10 w-full rounded-2xl bg-stone-100 dark:bg-slate-800/60" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-20 rounded-lg bg-stone-200 dark:bg-slate-800" />
                <div className="h-10 w-full rounded-2xl bg-stone-100 dark:bg-slate-800/60" />
              </div>
            </div>

            {/* Passion / Role skeleton */}
            <div className="space-y-2">
              <div className="h-4 w-28 rounded-lg bg-stone-200 dark:bg-slate-800" />
              <div className="h-10 w-full rounded-2xl bg-stone-100 dark:bg-slate-800/60" />
              <div className="flex gap-2 pt-1">
                <div className="h-6 w-16 rounded-full bg-stone-100 dark:bg-slate-800/60" />
                <div className="h-6 w-14 rounded-full bg-stone-100 dark:bg-slate-800/60" />
                <div className="h-6 w-20 rounded-full bg-stone-100 dark:bg-slate-800/60" />
              </div>
            </div>

            {/* Bio skeleton */}
            <div className="space-y-2">
              <div className="h-4 w-16 rounded-lg bg-stone-200 dark:bg-slate-800" />
              <div className="h-24 w-full rounded-2xl bg-stone-100 dark:bg-slate-800/60" />
            </div>

            {/* Links skeleton */}
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 w-24 rounded-lg bg-stone-200 dark:bg-slate-800" />
                  <div className="h-10 w-full rounded-2xl bg-stone-100 dark:bg-slate-800/60" />
                </div>
              ))}
            </div>

            {/* Buttons skeleton */}
            <div className="flex items-center gap-3 pt-2">
              <div className="h-10 w-32 rounded-2xl bg-stone-200 dark:bg-slate-800" />
              <div className="h-10 w-20 rounded-2xl bg-stone-100 dark:bg-slate-800/60" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <p className="text-sm text-stone-500 dark:text-slate-400">
          Unable to load your profile.
        </p>

        <Link
          to="/profile"
          className="mt-3 inline-block text-sm font-semibold text-amber-800 dark:text-amber-400 hover:underline"
        >
          Back to Profile
        </Link>
      </div>
    );
  }

  const avatarUrl = profile.avatar?.url;
  const initials = getInitials(profile.name);

  return (
    <>
      <Helmet>
        <title>Edit Profile — DevTackle</title>
      </Helmet>

      <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
        <Link
          to="/profile"
          className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-stone-600 dark:text-slate-300 shadow-sm transition hover:border-amber-500/50 hover:text-amber-500"
        >
          <ChevronLeft size={15} />
          Back to Profile
        </Link>

        <h1 className="mb-5 text-2xl font-extrabold tracking-tight text-stone-950 dark:text-white">
          Edit Profile
        </h1>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-6 shadow-sm"
          noValidate
        >
          {/* Onboarding Banner if entering via OAuth setup */}
          {isSetupUsername && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 p-4 text-amber-950 dark:text-amber-200"
            >
              <div className="flex items-start gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-500 text-stone-950 font-bold shadow-sm">
                  <Sparkles size={18} />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-stone-950 dark:text-white">
                    Pick your unique DevTackle username
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                    We've fetched your name and avatar from your social account! Please choose your preferred username to complete your profile setup.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Avatar */}

          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={profile.name}
                  width="64"
                  height="64"
                  decoding="async"
                  className="h-16 w-16 rounded-2xl object-cover"
                />
              ) : (
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-lg font-bold text-stone-950">
                  {initials}
                </div>
              )}

              <button
                type="button"
                onClick={handleAvatarClick}
                disabled={isUploadingAvatar || isRemovingAvatar}
                className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-white dark:border-slate-900 bg-amber-500 text-stone-950 transition-all hover:bg-amber-400 cursor-pointer active:scale-90 disabled:opacity-60 disabled:cursor-not-allowed"
                aria-label="Change profile photo"
              >
                {isUploadingAvatar ? (
                  <Loader2 size={11} className="animate-spin" />
                ) : (
                  <Camera size={11} />
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-stone-700 dark:text-slate-300">
                Profile Photo
              </p>

              <p className="text-xs text-stone-500 dark:text-slate-400">
                JPG, PNG or WebP. Max 2MB.
              </p>

              {avatarUrl && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  disabled={isUploadingAvatar || isRemovingAvatar}
                  className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isRemovingAvatar ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Trash2 size={12} />
                  )}

                  Remove photo
                </button>
              )}
            </div>
          </div>

          {/* Name + Username */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-slate-300"
              >
                Full Name
              </label>

              <input
                id="name"
                className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 px-3.5 py-2.5 text-sm text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                {...register("name")}
              />

              {errors.name && (
                <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="username"
                className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-slate-300"
              >
                Username
              </label>

              <input
                id="username"
                className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 px-3.5 py-2.5 text-sm text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                {...register("username")}
                ref={(e) => {
                  register("username").ref(e);
                  usernameInputRef.current = e;
                }}
              />

              {errors.username && (
                <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                  {errors.username.message}
                </p>
              )}
            </div>
          </div>

          {/* Passion / Role (Headline Badge) */}

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="headline"
                className="block text-sm font-semibold text-stone-700 dark:text-slate-300"
              >
                Passion / Role{" "}
                <span className="text-xs font-normal text-stone-500 dark:text-slate-400">
                  (Profile Badge)
                </span>
              </label>

              {currentHeadline && (
                <button
                  type="button"
                  onClick={() =>
                    setValue("headline", "", {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                  className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300"
                >
                  Clear Badge
                </button>
              )}
            </div>

            <div className="relative">
              <Sparkles
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 dark:text-slate-400"
              />

              <input
                id="headline"
                placeholder="e.g. Developer, Tester, Full Stack Dev, UI/UX Designer..."
                className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 py-2.5 pl-10 pr-3.5 text-sm text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                {...register("headline")}
              />
            </div>

            {/* Quick preset chips */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs text-stone-500 dark:text-slate-400">
                Presets:
              </span>
              {PASSION_PRESETS.map((preset) => {
                const isSelected =
                  currentHeadline?.trim().toLowerCase() ===
                  preset.toLowerCase();
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setValue(
                        "headline",
                        isSelected ? "" : preset,
                        { shouldDirty: true, shouldValidate: true }
                      );
                    }}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 ${
                      isSelected
                        ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                        : "bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700 hover:text-stone-900 dark:hover:text-white"
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>

            <p className="mt-1.5 text-xs text-stone-500 dark:text-slate-400">
              Select a preset or type your custom passion. Displayed as a badge next to your name. Leave empty if you don&apos;t want any badge.
            </p>

            {errors.headline && (
              <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                {errors.headline.message}
              </p>
            )}
          </div>

          {/* Bio */}

          <div>
            <label
              htmlFor="bio"
              className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-slate-300"
            >
              Bio
            </label>

            <textarea
              id="bio"
              rows={3}
              className="w-full resize-none rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 px-3.5 py-2.5 text-sm text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
              {...register("bio")}
            />

            {errors.bio && (
              <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                {errors.bio.message}
              </p>
            )}
          </div>

          {/* Other fields */}

          {LINK_FIELDS.map(
            ({ name, label, icon: Icon, placeholder }) => (
              <div key={name}>
                <label
                  htmlFor={name}
                  className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-slate-300"
                >
                  {label}
                </label>

                <div className="relative">
                  <Icon
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 dark:text-slate-400"
                  />

                  <input
                    id={name}
                    placeholder={placeholder}
                    className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 py-2.5 pl-10 pr-3.5 text-sm text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                    {...register(name)}
                  />
                </div>

                {errors[name] && (
                  <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                    {errors[name].message}
                  </p>
                )}
              </div>
            )
          )}

          {/* Actions */}

          <div className="flex items-center gap-3 pt-2">
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={isUpdating}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 py-3 font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:scale-[1.01] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUpdating && (
                 <Loader2 size={15} className="animate-spin" />
              )}

              {isUpdating
                ? "Saving..."
                : isSetupUsername
                ? "Complete Setup & Continue"
                : "Save Changes"}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(isSetupUsername ? "/explore" : "/profile")}
              className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-100 dark:bg-slate-800 px-6 py-3 font-semibold text-stone-700 dark:text-slate-300 transition hover:bg-stone-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              {isSetupUsername ? "Skip for now" : "Cancel"}
            </motion.button>
          </div>
        </motion.form>
      </div>
    </>
  );
}