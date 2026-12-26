"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ROUTES from "@/constants/routes";
import { updateUser } from "@/lib/actions/user.action";
import { ProfileSchema } from "@/lib/validations";

type ProfileValues = z.infer<typeof ProfileSchema>;

const inputClasses =
  "paragraph-regular background-light700_dark300 light-border-2 text-dark300_light700 no-focus min-h-[56px] border";

const TEXT_FIELDS: {
  name: Exclude<keyof ProfileValues, "bio">;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string;
}[] = [
  { name: "name", label: "Name", placeholder: "Your name", required: true },
  { name: "username", label: "Username", placeholder: "Your username", required: true },
  { name: "portfolio", label: "Portfolio Link", placeholder: "https://your-portfolio.com", type: "url" },
  { name: "location", label: "Location", placeholder: "Where do you live?" },
];

const ProfileForm = ({ user }: { user: User }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm<ProfileValues>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      name: user.name || "",
      username: user.username || "",
      portfolio: user.portfolio || "",
      location: user.location || "",
      bio: user.bio || "",
    },
  });

  const handleUpdateProfile = (values: ProfileValues) => {
    startTransition(async () => {
      const result = await updateUser(values);

      if (result.success) {
        toast.success("Success", { description: "Your profile has been updated." });
        router.push(ROUTES.PROFILE(user._id));
      } else {
        toast.error(`Error ${result.status}`, {
          description: result.error?.message || "Something went wrong",
        });
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleUpdateProfile)} className="mt-9 flex w-full flex-col gap-9">
        {TEXT_FIELDS.map(({ name, label, placeholder, required, type }) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            render={({ field }) => (
              <FormItem className="flex w-full flex-col gap-3">
                <FormLabel className="paragraph-semibold text-dark400_light800">
                  {label} {required && <span className="text-primary-500">*</span>}
                </FormLabel>
                <FormControl>
                  <Input type={type || "text"} className={inputClasses} placeholder={placeholder} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="paragraph-semibold text-dark400_light800">Bio</FormLabel>
              <FormControl>
                <Textarea rows={5} className={inputClasses} placeholder="What's special about you?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending} className="primary-gradient !text-light-900 w-fit">
            {isPending ? (
              <>
                <ReloadIcon className="mr-2 size-4 animate-spin" />
                <span>Saving</span>
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ProfileForm;
