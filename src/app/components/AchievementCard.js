import React from "react";
import Link from "next/link";
import { truncateString } from "../utils/common";
import { slugify } from "../achievements/caseStudies";

// Each card links to its own case study page (/case-studies/[slug]).
function AchievementCard({ data }) {
  return (
    <div className="row">
      {data.map((item, i) => {
        const href = `/case-studies/${slugify(item.heading)}`;
        const tags = (
          <div className="tags cardTags">
            {item.tags.map((tag) => (
              <button style={{ cursor: "default" }} key={tag}>
                {tag}
              </button>
            ))}
          </div>
        );
        if (item.showFull) {
          return (
            <React.Fragment key={item.heading}>
              <div className="row">
                <div className="col-md-6">
                  <Link href={href}>
                    <img
                      src={item.imageUrl}
                      alt={`${item.heading} case study`}
                      className="w-100"
                      style={{ objectFit: "cover", borderRadius: "10px" }}
                    />
                  </Link>
                </div>
                <div className="arrows-div mgTop25 col-md-6 d-flex align-items-start flex-column paddingLeft3">
                  <Link href={href} aria-label={`View ${item.heading} case study`}>
                    <img src="./images/achievement-page/arrow-1.png" alt="" />
                  </Link>
                  <h2 className="heading50 cardHead my-3">
                    <Link href={href} style={{ color: "inherit", textDecoration: "none" }}>
                      {item.heading}
                    </Link>
                  </h2>
                  <p className="paragraphText">{truncateString(item.description, 450)}</p>
                  {tags}
                </div>
              </div>
              <hr className="my-5" />
            </React.Fragment>
          );
        }
        return (
          <div
            style={{ position: "relative" }}
            className={`col-md-6 my-4 ${i < data.length - 2 ? "border-bottom pb-5" : ""}`}
            key={item.heading}
          >
            <Link href={href}>
              <img
                src={item.imageUrl}
                className="w-100"
                style={{ objectFit: "cover", borderRadius: "10px" }}
                alt={`${item.heading} case study`}
              />
            </Link>
            <div className="arrows-div d-flex align-items-start me-4 justify-content-center flex-column mt-4">
              <Link href={href} aria-label={`View ${item.heading} case study`}>
                <img src="./images/achievement-page/arrow-1.png" alt="" />
              </Link>
              <h2 className="heading50 cardHead">
                <Link href={href} style={{ color: "inherit", textDecoration: "none" }}>
                  {item.heading}
                </Link>
              </h2>
              <p className="paragraphText">{truncateString(item.description, 270)}</p>
              {tags}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AchievementCard;
