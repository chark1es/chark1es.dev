export default function SkillChips({
    skills = [],
}: {
    skills?: { skill: string }[];
}) {
    if (skills.length === 0) return null;
    return (
        <div className="chips">
            {skills.map(({ skill }) => (
                <span key={skill} className="skill-token">
                    {skill}
                </span>
            ))}
        </div>
    );
}
