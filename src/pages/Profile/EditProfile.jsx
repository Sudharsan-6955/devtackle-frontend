import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { ChevronLeft, Camera, Globe, Code2, Briefcase, GraduationCap, Loader2 } from "lucide-react";
const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  username: z.string().min(3, "At least 3 characters").regex(/^[a-z0-9_]+$/i, "Letters, numbers, underscores only"),
  bio: z.string().max(280, "Keep it under 280 characters").optional(),
  website: z.string().url("Enter a full URL").optional().or(z.literal("")),
  github: z.string().optional(),
  linkedin: z.string().optional(),
  college: z.string().optional(),
});

const LINK_FIELDS = [
  { name: "website", label: "Website", icon: Globe, placeholder: "https://yourdomain.dev" },
  { name: "github", label: "GitHub", icon: Code2, placeholder: "github.com/username" },
  { name: "linkedin", label: "LinkedIn", icon: Briefcase, placeholder: "linkedin.com/in/username" },
  { name: "college", label: "College / University", icon: GraduationCap, placeholder: "e.g. MIT" },
];

export default function EditProfile() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "Sarah Chen",
      username: "sarahchen",
      bio: "Senior Frontend Engineer passionate about React, TypeScript, and developer tooling. Building great UIs one component at a time. 🚀",
      website: "https://sarahchen.dev",
      github: "github.com/sarahchen",
      linkedin: "linkedin.com/in/sarahchen",
      college: "MIT",
    },
  });

  const onSubmit = async (data) => {
    // TODO: wire to your PATCH /users/me endpoint
    await new Promise((r) => setTimeout(r, 600));
    toast.success("Profile updated.");
    navigate("/profile");
  };

  return (
    <>
      <Helmet><title>Edit Profile — DevSolve</title></Helmet>

      <div className="max-w-xl mx-auto">
        <Link to="/profile" className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-3 w-fit">
          <ChevronLeft size={15} /> Back to Profile
        </Link>
        <h1 className="text-xl font-semibold text-slate-900 mb-5">Edit Profile</h1>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl bg-white border border-slate-200/70 shadow-sm p-6 space-y-5"
          noValidate
        >
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 grid place-items-center text-white font-semibold text-lg">
                SC
              </div>
              <button
                type="button"
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-indigo-600 grid place-items-center text-white border-2 border-white hover:bg-indigo-700 active:scale-90 transition-all"
                aria-label="Change profile photo"
              >
                <Camera size={11} />
              </button>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700">Profile Photo</p>
              <p className="text-xs text-slate-400">JPG, PNG or GIF. Max 2MB.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm text-slate-600 mb-1.5">Full Name</label>
              <input
                id="name"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-400 focus:bg-white outline-none transition-colors"
                {...register("name")}
              />
              {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="username" className="block text-sm text-slate-600 mb-1.5">Username</label>
              <input
                id="username"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-400 focus:bg-white outline-none transition-colors"
                {...register("username")}
              />
              {errors.username && <p className="mt-1 text-xs text-rose-500">{errors.username.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="bio" className="block text-sm text-slate-600 mb-1.5">Bio</label>
            <textarea
              id="bio"
              rows={3}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-400 focus:bg-white outline-none transition-colors resize-none"
              {...register("bio")}
            />
            {errors.bio && <p className="mt-1 text-xs text-rose-500">{errors.bio.message}</p>}
          </div>

          {LINK_FIELDS.map(({ name, label, icon: Icon, placeholder }) => (
            <div key={name}>
              <label htmlFor={name} className="block text-sm text-slate-600 mb-1.5">{label}</label>
              <div className="relative">
                <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id={name}
                  placeholder={placeholder}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-400 focus:bg-white outline-none transition-colors"
                  {...register(name)}
                />
              </div>
              {errors[name] && <p className="mt-1 text-xs text-rose-500">{errors[name].message}</p>}
            </div>
          ))}

          <div className="flex items-center gap-3 pt-2">
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium py-2.5 transition-colors shadow-sm shadow-indigo-200"
            >
              {isSubmitting && <Loader2 size={15} className="animate-spin" />}
              {isSubmitting ? "Saving…" : "Save Changes"}
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/profile")}
              className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium px-5 py-2.5 transition-colors"
            >
              Cancel
            </motion.button>
          </div>
        </motion.form>
      </div>
    </>
  );
}