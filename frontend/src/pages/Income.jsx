import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { BiDollar, BiCategory, BiCalendar, BiNote } from "react-icons/bi";
import { RiFileTextLine } from "react-icons/ri";

const Income = () => {
  const { addIncome } = useContext(AppContext);

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    description: "",
    date: getTodayDate(), // default to today's date
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addIncome(
      formData.title,
      Number(formData.amount),
      formData.category,
      formData.description,
      formData.date
    );
    setFormData({
      title: "",
      amount: "",
      category: "",
      description: "",
      date: getTodayDate(), // reset date back to today
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-600 via-green-500 to-green-400 p-4 md:p-6">
      {/* Form Card */}
      <div className="w-full max-w-2xl p-4 md:p-10 bg-green-900 bg-opacity-60 rounded-2xl md:rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 text-white">
        <h1 className="text-2xl md:text-4xl font-extrabold mb-6 md:mb-8 text-center tracking-wide">
          Add Income
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
          {/* Title */}
          <div className="relative group">
            <label className="absolute -top-4 md:-top-5 left-1 px-1 font-medium text-xs md:text-sm transition-all group-focus-within:text-base md:group-focus-within:text-lg">
              Title
            </label>
            <div className="flex items-center gap-2 md:gap-3 bg-transparent md:bg-white md:bg-opacity-10 rounded-lg md:rounded-xl px-2 py-1 md:px-3 md:py-2 border-0 md:border md:border-white/30 focus-within:ring-0 md:focus-within:ring-1 md:focus-within:ring-emerald-400 transition transform hover:scale-100 md:hover:scale-[1.02]">
              <RiFileTextLine className="text-white/70 text-lg md:text-xl transition-colors group-focus-within:text-emerald-300" />
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Income title"
                className="w-full outline-none px-1 py-1 text-white placeholder-white/60 bg-transparent text-sm md:text-base"
                required
              />
            </div>
          </div>

          {/* Amount */}
          <div className="relative group">
            <label className="absolute -top-4 md:-top-5 left-1 px-1 font-medium text-xs md:text-sm transition-all group-focus-within:text-base md:group-focus-within:text-lg">
              Amount
            </label>
            <div className="flex items-center gap-2 md:gap-3 bg-transparent md:bg-white md:bg-opacity-10 rounded-lg md:rounded-xl px-2 py-1 md:px-3 md:py-2 border-0 md:border md:border-white/30 focus-within:ring-0 md:focus-within:ring-1 md:focus-within:ring-emerald-400 transition transform hover:scale-100 md:hover:scale-[1.02]">
              <BiDollar className="text-white/70 text-lg md:text-xl transition-colors group-focus-within:text-emerald-300" />
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                className="w-full outline-none px-1 py-1 text-white placeholder-white/60 bg-transparent text-sm md:text-base"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div className="relative group">
            <label className="absolute -top-4 md:-top-5 left-1 px-1 font-medium text-xs md:text-sm transition-all group-focus-within:text-base md:group-focus-within:text-lg">
              Category
            </label>
            <div className="flex items-center gap-2 md:gap-3 bg-transparent md:bg-white md:bg-opacity-10 rounded-lg md:rounded-xl px-2 py-1 md:px-3 md:py-2 border-0 md:border md:border-white/30 focus-within:ring-0 md:focus-within:ring-1 md:focus-within:ring-emerald-400 transition transform hover:scale-100 md:hover:scale-[1.02]">
              <BiCategory className="text-white/70 text-lg md:text-xl transition-colors group-focus-within:text-emerald-300" />
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full outline-none px-1 py-1 text-white bg-transparent text-sm md:text-base"
                required
              >
                <option value="" disabled>
                  Select category
                </option>
                <option value="monthly-salary" className="text-black">
                  Monthly Salary
                </option>
                <option value="dividends" className="text-black">
                  Dividends
                </option>
                <option value="consulting" className="text-black">
                  Consulting
                </option>
                <option value="real-estate" className="text-black">
                  Real Estate
                </option>
                <option value="side-hustle" className="text-black">
                  Side Hustle
                </option>
                <option value="other" className="text-black">
                  Other
                </option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="relative group">
            <label className="absolute -top-4 md:-top-5 left-1 px-1 font-medium text-xs md:text-sm transition-all group-focus-within:text-base md:group-focus-within:text-lg">
              Description
            </label>
            <div className="flex items-start gap-2 md:gap-3 bg-transparent md:bg-white md:bg-opacity-10 rounded-lg md:rounded-xl px-2 py-1 md:px-3 md:py-2 border-0 md:border md:border-white/30 focus-within:ring-0 md:focus-within:ring-1 md:focus-within:ring-emerald-400 transition transform hover:scale-100 md:hover:scale-[1.02]">
              <BiNote className="text-white/70 text-lg md:text-xl mt-1 transition-colors group-focus-within:text-emerald-300" />
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter description"
                rows="3"
                className="w-full outline-none px-1 py-1 text-white resize-none placeholder-white/60 bg-transparent text-sm md:text-base"
                required
              ></textarea>
            </div>
          </div>

          {/* Date */}
          <div className="relative group">
            <label className="absolute -top-4 md:-top-5 left-1 px-1 font-medium text-xs md:text-sm transition-all group-focus-within:text-base md:group-focus-within:text-lg">
              Date
            </label>
            <div className="flex items-center gap-2 md:gap-3 bg-transparent md:bg-white md:bg-opacity-10 rounded-lg md:rounded-xl px-2 py-1 md:px-3 md:py-2 border-0 md:border md:border-white/30 focus-within:ring-0 md:focus-within:ring-1 md:focus-within:ring-emerald-400 transition transform hover:scale-100 md:hover:scale-[1.02]">
              <BiCalendar className="text-white/70 text-lg md:text-xl transition-colors group-focus-within:text-emerald-300" />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full outline-none px-1 py-1 text-white placeholder-white/60 bg-transparent text-sm md:text-base"
                required
                max={getTodayDate()} // no future dates allowed
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-2 md:py-3 rounded-xl md:rounded-2xl font-semibold text-base md:text-lg hover:from-emerald-600 hover:to-emerald-700 shadow-lg transform hover:scale-100 md:hover:scale-105 transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Income;
