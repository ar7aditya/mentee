import React, { useState } from "react";
import { CheckCircle } from "lucide-react";

import { mockMentorshipPrograms } from "../mocks";

interface ProgramCreationProps {
  setProgramCreated?: (created: boolean) => void;
  setProgramData?: (data: any) => void;
  programData?: any;
}

const ProgramCreation: React.FC<ProgramCreationProps> = ({
  setProgramCreated,
  setProgramData,
  programData,
}) => {
  /* ---------------- STATE ---------------- */

  const [formData, setFormData] = useState({
    programName: "",
    description: "",
    department: "",
    year: new Date().getFullYear(),
    startDate: "",
    endDate: "",
    isActive: true,
  });

  // Local state for mock programs (simulate DB)
  const [programs, setPrograms] = useState([...mockMentorshipPrograms]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [programCreatedLocal, setProgramCreatedLocal] = useState(false);
  const [error, setError] = useState("");

  const tabList = [
    {
      key: "programInfo",
      label: "Program Information",
      isComplete: () => isProgramInfoComplete(),
    },
    {
      key: "dates",
      label: "Program Dates",
      isComplete: () => isDatesComplete(),
    },
    {
      key: "settings",
      label: "Settings",
      isComplete: () => true,
    },
  ];
  const [activeTab, setActiveTab] = useState("programInfo");

  // If you want to load existing program data, add logic here

  /* ---------------- SUBMIT (REAL API) ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    const { startDate, endDate } = formData;
    if (new Date(startDate) >= new Date(endDate)) {
      setError("End date must be after start date.");
      setIsSubmitting(false);
      return;
    }
    // Simulate program creation locally (add to mock list)
    setTimeout(() => {
      const newProgram = {
        id: `program${programs.length + 1}`,
        name: formData.programName,
        description: formData.description,
        department: formData.department,
        year: Number(formData.year),
        startDate: formData.startDate,
        endDate: formData.endDate,
        isActive: formData.isActive,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setPrograms((prev) => [...prev, newProgram]);
      setProgramCreatedLocal(true);
      setProgramCreated?.(true);
      setProgramData?.({ ...formData });
      setIsSubmitting(false);
      // Optionally reset form
      setFormData({
        programName: "",
        description: "",
        department: "",
        year: new Date().getFullYear(),
        startDate: "",
        endDate: "",
        isActive: true,
      });
    }, 800);
  };

  const getNextTabKey = (currentKey) => {
    const idx = tabList.findIndex((tab) => tab.key === currentKey);
    if (idx >= 0 && idx < tabList.length - 1) {
      return tabList[idx + 1].key;
    }
    return null;
  };

  // No collapsible sections needed for tabs

  const isProgramInfoComplete = () =>
    formData.programName.trim() &&
    formData.description.trim() &&
    formData.department.trim() &&
    formData.year;

  const isDatesComplete = () => formData.startDate && formData.endDate;

  // No blur/collapse logic needed for tabs

  const todayDate = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  /* ---------------- UI ---------------- */

  return (
    <>
      <div className="space-y-3">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            Create New Program
          </h2>
          <p className="text-gray-600 mt-1 text-sm">
            Setup your program with basic details
          </p>
        </div>
        {/* Tab Navigation */}
        <div className="flex justify-center gap-2 mb-4">
          {tabList.map((tab, idx) => {
            // Only enable tab if all previous tabs are complete
            const isEnabled =
              idx === 0 || tabList.slice(0, idx).every((t) => t.isComplete());
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => isEnabled && setActiveTab(tab.key)}
                disabled={!isEnabled}
                className={`px-3 py-1 rounded-t font-semibold border-b-2 text-[0.9rem] transition-all focus:outline-none
                  ${
                    activeTab === tab.key
                      ? "bg-yellow-400 text-gray-900 border-yellow-500 shadow-md"
                      : isEnabled
                        ? "bg-gray-100 text-gray-700 border-transparent hover:bg-yellow-100 hover:text-yellow-700"
                        : "bg-gray-50 text-gray-400 border-transparent cursor-not-allowed"
                  }
                `}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="bg-white border border-gray-200 rounded-b-xl p-3 shadow-md">
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Tab Content */}
            {activeTab === "programInfo" && (
              <div className="px-2 pb-2 mt-4 space-y-2">
                {/* Program Name */}
                <div>
                  <label className="block text-[1rem] font-bold text-gray-900 mb-1">
                    Program Name
                  </label>
                  <input
                    type="text"
                    value={formData.programName}
                    onChange={(e) =>
                      setFormData({ ...formData, programName: e.target.value })
                    }
                    className="w-full px-2 py-2 bg-gray-50 border-2 border-gray-200 rounded focus:ring-2 focus:ring-yellow-400 text-[1rem] placeholder:text-xs"
                    required
                    placeholder="Enter program name"
                  />
                </div>
                {/* Description */}
                <div>
                  <label className="block text-[1rem] font-bold text-gray-900 mb-1">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    maxLength={1000}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full px-2 py-2 bg-gray-50 border-2 border-gray-200 rounded h-16 focus:ring-2 focus:ring-yellow-400 text-[1rem] placeholder:text-xs"
                    required
                    placeholder="Enter program description"
                  />
                  <div className="text-right text-sm text-gray-500 mt-1">
                    {formData.description.length} / 1000 characters
                  </div>
                </div>
                {/* Department */}
                <div>
                  <label className="block text-[1rem] font-bold text-gray-900 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({ ...formData, department: e.target.value })
                    }
                    className="w-full px-2 py-2 bg-gray-50 border-2 border-gray-200 rounded focus:ring-2 focus:ring-yellow-400 text-[1rem] placeholder:text-xs"
                    required
                    placeholder="Enter department"
                  />
                </div>
                {/* Year */}
                <div>
                  <label className="block text-[1rem] font-bold text-gray-900 mb-1">
                    Year
                  </label>
                  <input
                    type="number"
                    min="2000"
                    max="2100"
                    value={formData.year}
                    onChange={(e) =>
                      setFormData({ ...formData, year: e.target.value })
                    }
                    className="w-full px-2 py-2 bg-gray-50 border-2 border-gray-200 rounded focus:ring-2 focus:ring-yellow-400 text-[1rem] placeholder:text-xs"
                    required
                    placeholder="Enter year"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="mt-2 px-3 py-1 bg-yellow-400 text-gray-900 rounded font-semibold shadow text-sm"
                    disabled={!isProgramInfoComplete()}
                    onClick={() => setActiveTab(getNextTabKey("programInfo"))}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
            {activeTab === "dates" && (
              <div className="px-2 pb-2 mt-4 space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {/* Start Date */}
                  <div>
                    <label className="block text-[1rem] font-semibold text-gray-700 mb-1">
                      Start Date
                    </label>
                    <input
                      type="date"
                      min={todayDate}
                      value={formData.startDate}
                      onChange={(e) =>
                        setFormData({ ...formData, startDate: e.target.value })
                      }
                      className="w-full px-2 py-2 bg-gray-50 border-2 border-gray-200 rounded focus:ring-2 focus:ring-yellow-400 text-[1rem]"
                      required
                    />
                  </div>
                  {/* End Date */}
                  <div>
                    <label className="block text-[1rem] font-semibold text-gray-700 mb-1">
                      End Date
                    </label>
                    <input
                      type="date"
                      min={formData.startDate || todayDate}
                      value={formData.endDate}
                      onChange={(e) =>
                        setFormData({ ...formData, endDate: e.target.value })
                      }
                      className="w-full px-2 py-2 bg-gray-50 border-2 border-gray-200 rounded focus:ring-2 focus:ring-yellow-400 text-[1rem]"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="mt-2 px-3 py-1 bg-yellow-400 text-gray-900 rounded font-semibold shadow text-sm"
                    disabled={!isDatesComplete()}
                    onClick={() => setActiveTab(getNextTabKey("dates"))}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
            {activeTab === "settings" && (
              <div className="px-2 pb-2 mt-4 space-y-2">
                {/* Is Active */}
                <div>
                  <label className="block text-[1rem] font-bold text-gray-900 mb-1">
                    Program Status
                  </label>
                  <select
                    value={formData.isActive ? "active" : "inactive"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        isActive: e.target.value === "active",
                      })
                    }
                    className="w-full py-2 px-4 pr-10 rounded border-2 border-gray-300 focus:border-yellow-400 focus:outline-none text-gray-700 font-semibold appearance-none bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Completed</option>
                  </select>
                </div>
              </div>
            )}
            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-300 text-red-700 p-2 rounded text-sm">
                {error}
              </div>
            )}
            {/* Submit / Success */}
            {activeTab === "settings" &&
              (!programCreatedLocal ? (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2 bg-linear-to-r from-yellow-400 to-amber-400 text-gray-900 rounded font-bold text-base shadow-lg disabled:opacity-50"
                >
                  {isSubmitting ? "Creating Program..." : "Create Program"}
                </button>
              ) : (
                <div className="space-y-2">
                  <div className="bg-green-50 border-2 border-green-400 rounded p-2 flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <p className="font-semibold text-green-900 text-sm">
                      Program Created Successfully
                    </p>
                  </div>
                </div>
              ))}
          </form>
        </div>
      </div>
      {/* List of Programs (Mock Data) */}
      <div className="mt-8 max-w-3xl mx-auto">
        <h3 className="text-lg font-bold mb-2 text-gray-800">All Programs</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded shadow-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm">
                <th className="px-3 py-2 border-b">Name</th>
                <th className="px-3 py-2 border-b">Department</th>
                <th className="px-3 py-2 border-b">Year</th>
                <th className="px-3 py-2 border-b">Start</th>
                <th className="px-3 py-2 border-b">End</th>
                <th className="px-3 py-2 border-b">Status</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((p) => (
                <tr key={p.id} className="text-sm border-b last:border-b-0">
                  <td className="px-3 py-2">{p.name}</td>
                  <td className="px-3 py-2">{p.process || "-"}</td>
                  <td className="px-3 py-2">{p.year}</td>
                  <td className="px-3 py-2">{p.startDate}</td>
                  <td className="px-3 py-2">{p.endDate}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                        p.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {p.isActive ? "Active" : "Completed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ProgramCreation;
