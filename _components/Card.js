"use client"

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateUser, deleteUser } from "../appStore/userSlice";
import { Earth, Heart, Mail, PencilLine, Phone, Trash2 } from "lucide-react";

/**
 * Renders a Card component displaying user profile information and controls for editing and deleting the user.
 * Parameters: { user } (An object containing user data including id, name, email, phone, website, and username).
 * The component manages the state for the edit form visibility and the form data, dispatching actions to the Redux store to update or delete the user.
 */
const Card = ({ user }) => {
  const { id, name, email, phone, website, username } = user;
  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name, email, phone, website });

  const handleEdit = () => setShowForm(true);
  const handleDelete = () => dispatch(deleteUser(id));

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUser({ id, updatedData: formData }));
    setShowForm(false);
  };

  return (
    <div className="w-full flex flex-col border border-gray-400 overflow-hidden shadow-sm">
      <div className="bg-gray-100 flex justify-center">
        <img
          className="size-[200px]"
          src={`https://api.dicebear.com/9.x/personas/svg?seed=${username}`}
          alt="user Profile"
        />
      </div>

      <div className="px-6 py-8 flex flex-col gap-2">
        <h1 className="font-medium text-lg">{name}</h1>
        <div className="flex items-center gap-2">
          <Mail size={20} strokeWidth={1} /> <span>{email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={20} strokeWidth={1} /> <span>{phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <Earth size={20} strokeWidth={1} /> <span>{website}</span>
        </div>
      </div>

      <div className="w-full flex p-4 bg-gray-100">
        <button className="w-1/3 flex justify-center">
          <Heart className="text-red-500 hover:fill-red-500" size={20} strokeWidth={1} />
        </button>

        <button
          onClick={handleEdit}
          className="w-1/3 flex justify-center border-x-2 border-gray-300"
        >
          <PencilLine size={20} strokeWidth={1} />
        </button>

        <button onClick={handleDelete} className="w-1/3 flex justify-center">
          <Trash2 size={20} strokeWidth={1} />
        </button>
      </div>

      {/* Form for update user  */}

      {showForm && (
        <div className="fixed inset-0 flex justify-center items-center z-10 backdrop-blur-xs">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-md w-[90%] sm:w-[400px] flex flex-col gap-3 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-center">User Profile</h2>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="name"
              className="border p-2 rounded"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email"
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="phone"
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="website"
              className="border p-2 rounded"
              required
            />
            <div className="flex gap-4 mt-4">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="w-1/2 px-4 py-2 border"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 bg-gray-300 px-4 py-2"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};  

export default Card;
