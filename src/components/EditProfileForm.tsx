import { useForm, useFieldArray, type SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const profileSchema = z.object({
  socials: z
    .array(
      z.object({
        name: z.string().min(1, "Назва обов'язкова"),
        url: z.url('Невірний формат посилання (потрібно https://...)'),
      }),
    )
    .min(1, 'Додайте хоча б одну соцмережу'),
});

type IProfileForm = z.infer<typeof profileSchema>;

export default function ProfileEditForm() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      socials: [{ name: '', url: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'socials',
  });

  const onSubmit: SubmitHandler<IProfileForm> = (data) => {
    console.log('Відправлені дані соцмереж:', data);
  };

  return (
    <form
onSubmit={handleSubmit(onSubmit)}
className="flex flex-col gap-5 w-[60%] max-w-md mx-auto bg-blue-100 rounded-xl border-blue-500 border-2"
>
<h2 className="text-2xl font-bold text-center mb-2">
  Редагувати профіль
</h2>

<h3 className="text-xl font-bold mb-2">Соціальні мережі</h3>

<div className="flex flex-col gap-3">
{fields.map((field, index) => (
  <div
    key={field.id}
    className="flex flex-col gap-2 bg-blue-50 p-3 border border-blue-400 rounded-md relative"
  >
    {fields.length > 1 && (
      <button
        type="button"
        onClick={() => remove(index)}
        className="absolute top-2 right-2 text-red-500 text-sm font-bold hover:text-red-700"
      >
        ✕
      </button>
    )}
    <input
  placeholder="Назва (напр., Instagram)"
  className="border border-blue-300 rounded-md p-1.5 text-base w-full outline-none focus:border-blue-600"
  {...register(`socials.${index}.name` as const)}
/>
{errors.socials?.[index]?.name && (
  <span className="text-red-500 text-sm font-semibold">
    {errors.socials[index]?.name?.message}
  </span>
)}

<input
  placeholder="Посилання (https://...)"
  className="border border-blue-300 rounded-md p-1.5 text-base w-full outline-none focus:border-blue-600"
  {...register(`socials.${index}.url` as const)}
/>
{errors.socials?.[index]?.url && (
  <span className="text-red-500 text-sm font-semibold">
    {errors.socials[index]?.url?.message}
  </span>
)}
</div>
 //----------------------------------------
 


  );
}
