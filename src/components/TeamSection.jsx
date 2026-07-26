import SectionTitle from "./SectionTitle";
import TeamCard from "./TeamCard";
import { team } from "../data/team";

function TeamSection() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="OUR TEAM"
          title="Meet Our Experts"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {team.map((member) => (
            <TeamCard
              key={member.id}
              member={member}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default TeamSection;