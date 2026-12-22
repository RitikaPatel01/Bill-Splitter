
function MemberList({ members, groupName }) {
  return (
    <section className="card members-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR PEOPLE</p>
          <h3>{groupName} Members</h3>
        </div>

        <span className="member-count">
          {members.length} Members
        </span>
      </div>

      <div className="member-list">
        {members.map((member) => (
          <div className="member-item" key={member}>
            <div className="member-avatar">
              {member.charAt(0).toUpperCase()}
            </div>

            <span>{member}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MemberList;
