import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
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
} from "lucide-react";

import { useProfile } from "./hooks/useProfile";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),

  username: z
    .string()
    .min(3, "At least 3 characters")
    .regex(
      /^[a-z0-9_]+$/i,
      "Letters, numbers, underscores only"
    ),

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
  bio: "",
  website: "",
  github: "",
  linkedin: "",
  college: "",
};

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

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U";

export default function EditProfile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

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
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  // Sync profile data with the form.
  useEffect(() => {
    if (!profile) return;

    reset({
      name: profile.name || "",
      username: profile.username || "",
      bio: profile.bio || "",
      website: profile.website || "",
      github: profile.github || "",
      linkedin: profile.linkedin || "",
      college: profile.college || "",
    });
  }, [profile, reset]);

  const onSubmit = async (data) => {
    try {
      await updateProfile(data);

      toast.success("Profile updated successfully");
      navigate("/profile");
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

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image");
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

        <div className="mx-auto max-w-xl">
          <div className="mb-5 h-5 w-32 animate-pulse rounded bg-slate-200" />

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-5">
              <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-200" />

              <div className="h-10 animate-pulse rounded-xl bg-slate-100" />

              <div className="h-10 animate-pulse rounded-xl bg-slate-100" />

              <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <p className="text-sm text-slate-500">
          Unable to load your profile.
        </p>

        <Link
          to="/profile"
          className="mt-3 inline-block text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline"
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
                className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-white dark:border-slate-900 bg-amber-500 text-stone-950 transition-all hover:bg-amber-400 active:scale-90 disabled:opacity-60"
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
                accept="image/jpeg,image/png,image/gif,image/webp"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-stone-700 dark:text-slate-300">
                Profile Photo
              </p>

              <p className="text-xs text-stone-400 dark:text-slate-500">
                JPG, PNG, GIF or WebP. Max 2MB.
              </p>

              {avatarUrl && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  disabled={isUploadingAvatar || isRemovingAvatar}
                  className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-rose-500 hover:text-rose-600 disabled:opacity-50"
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
                <p className="mt-1 text-xs text-rose-500">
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
              />

              {errors.username && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.username.message}
                </p>
              )}
            </div>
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
              <p className="mt-1 text-xs text-rose-500">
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
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 dark:text-slate-500"
                  />

                  <input
                    id={name}
                    placeholder={placeholder}
                    className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 py-2.5 pl-10 pr-3.5 text-sm text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                    {...register(name)}
                  />
                </div>

                {errors[name] && (
                  <p className="mt-1 text-xs text-rose-500">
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
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 py-3 font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUpdating && (
                <Loader2 size={15} className="animate-spin" />
              )}

              {isUpdating ? "Saving..." : "Save Changes"}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/profile")}
              className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-100 dark:bg-slate-800 px-6 py-3 font-semibold text-stone-700 dark:text-slate-300 transition hover:bg-stone-200 dark:hover:bg-slate-700"
            >
              Cancel
            </motion.button>
          </div>
        </motion.form>
      </div>
    </>
  );
}