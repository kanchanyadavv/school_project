import React from "react";
import { useForm } from "react-hook-form";

interface FormValues {
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email: string;
  image: FileList;
}

const AddSchool: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("contact", data.contact);
      formData.append("email", data.email);

      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }

      const res = await fetch("/api/school", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      if (result.success) {
        alert("✅ School added successfully!");
      } else {
        alert("❌ Failed to add school: " + result.error);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-8 text-center text-purple-700">
          Add New School
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* School Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">School Name</label>
            <input
              type="text"
              {...register("name", { required: "School name is required" })}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input
              type="text"
              {...register("address", { required: "Address is required" })}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500"
            />
            {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
          </div>

          {/* City & State */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input
                type="text"
                {...register("city", { required: "City is required" })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500"
              />
              {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">State</label>
              <input
                type="text"
                {...register("state", { required: "State is required" })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500"
              />
              {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}
            </div>
          </div>

          {/* Contact & Email */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Contact</label>
              <input
                type="text"
                {...register("contact", {
                  required: "Contact is required",
                  pattern: { value: /^[0-9]{10,15}$/, message: "10-15 digits only" },
                })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500"
              />
              {errors.contact && <p className="text-red-500 text-sm">{errors.contact.message}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
                })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Upload Image</label>
            <input
              type="file"
              accept="image/*"
              {...register("image", { required: "Image is required" })}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 bg-white focus:ring-purple-500 focus:border-purple-500"
            />
            {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition-all"
          >
            Add School
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddSchool;
