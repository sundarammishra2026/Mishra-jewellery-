import { FaLinkedin, FaInstagram } from "react-icons/fa";

function TeamCard({ member }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      <div className="bg-yellow-100 h-60 flex items-center justify-center">

        <div className="w-28 h-28 rounded-full bg-yellow-600 text-white flex items-center justify-center text-4xl font-bold">
          {member.initials}
        </div>

      </div>

      <div className="p-6 text-center">

        <h3 className="text-2xl font-bold">
          {member.name}
        </h3>

        <p className="text-gray-500 mt-2">
          {member.role}
        </p>

        <div className="flex justify-center gap-4 mt-6">

          <button className="w-10 h-10 rounded-full bg-yellow-600 text-white flex items-center justify-center hover:bg-yellow-700">
            <FaLinkedin />
          </button>

          <button className="w-10 h-10 rounded-full bg-yellow-600 text-white flex items-center justify-center hover:bg-yellow-700">
            <FaInstagram />
          </button>

        </div>

      </div>

    </div>
  );
}

export default TeamCard;