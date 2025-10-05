/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import "./dashboard.css";

export const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="section flex flex-col gap-5"
      >
        <table className="custom-table">
          <thead>
            <tr className="bg-blue-500 text-white font-bold text-lg">
              <th className="p-3">About Us</th>
              {/* <th className="p-3">Announcements</th>
              <th className="p-3">Reimbursements</th> */}
            </tr>
          </thead>
          <tbody className="!border-1 !border-solid !border-black">
            <tr>
              <td className="p-4 border !text-justify">
                The ECHO Club at JSB aims to enhance student engagement by
                promoting participation in inter-college and inter-university
                competitions hosted by reputed institutions (e.g., IIMs, IITs,
                XLRI, MDI, FMS, SP Jain, and NMIMS) during the August–December
                2025 semester. The club will disseminate information about
                events, facilitate registrations, and support participation
                through reimbursements for travel and registration fees for 50
                students, each participating in an average of 1 competition (50
                total participations). Eligibility will be determined by the
                concerned authority to ensure alignment with premier institutes.
                The total estimated budget for the semester is INR 3, 07,000,
                with clear reimbursement guidelines to ensure cost control and
                fairness.
              </td>
            </tr>
          </tbody>
        </table>
        <table className="custom-table">
          <thead>
            <tr className="bg-blue-500 text-white font-bold text-lg">
              <th className="p-3">Announcements</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 border flex flex-col gap-1.5 max-h-52 overflow-y-auto">
                <a
                  className="text-red-500"
                  href="https://unstop.com/p/equity-research-challenge-iim-kashipur-1561205?fbclid=PAb21jcANGAHtleHRuA2FlbQIxMQABp8isZBvxWJciZRCDvCfKsUm9hJUQQrLlvjfd364hi7Y6wuDVhm8ddNnoloK__aem_mNy4CowEHr4jpat3wKB6vw"
                  target="_blank"
                >
                  A
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/GPfBDuh?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Competitions"
                  target="_blank"
                >
                  B
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/ZuS8VaJ?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Quizzes"
                  target="_blank"
                >
                  C
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/WqrhVUv?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Competitions"
                  target="_blank"
                >
                  D
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/Ssj73vz?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Competitions"
                  target="_blank"
                >
                  E
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/X8ezwRG?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Competitions"
                  target="_blank"
                >
                  F
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/tkmV4IS?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Competitions"
                  target="_blank"
                >
                  G
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/Eo5MJ96?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Competitions"
                  target="_blank"
                >
                  H
                </a>
                <a
                  className="text-red-500"
                  href="https://unstop.com/o/OsUFto6?lb=RwvHsbrD&utm_medium=Share&utm_source=lakshsha2105&utm_campaign=Competitions"
                  target="_blank"
                >
                  I
                </a>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="custom-table">
        <thead className="my-2">
          <tr >
            <th  colSpan="2" className="table-heading">
              Reimbursements
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Travel Reimbursements */}
          <tr className='border-1 border-solid border-white'>
            <th>Travel Reimbursements</th>
            <td className="border-1 border-solid border-gray-600 !text-left">
              <strong className="text-left">Objective:</strong> Support student travel with clear
              reimbursement guidelines. <br />
              <strong>Guidelines:</strong>
              <ul className="text-left">
                <li>Preferred: AC 3-tier train or AC bus.</li>
                <li>
                  Flights allowed only if no train/bus available, capped ₹10,000
                  (economy).
                </li>
                <li>Submit tickets & certificates within 15 days.</li>
                <li>
                  Eligibility: Student ID + bonafide + proof of participation.
                </li>
              </ul>
              <strong>Assumptions:</strong>
              <ul className="text-left">
                <li>50 students, 1 competition each.</li>
                <li>40 trips = train/bus; 10 trips = flights.</li>
                <li>
                  Train avg ₹2,000, Bus avg ₹1,800, Flight avg ₹10,000.
                </li>
              </ul>
              <strong>Estimated Costs:</strong>
              Train/Bus = ₹77,000 <br />
              Flights = ₹1,00,000 <br />
              <strong>Total: ₹1,77,000</strong>
            </td>
          </tr>

          {/* Registration Fee Reimbursements */}
          <tr className='border-1 border-solid border-white'>
            <th>Registration Fee Reimbursements</th>
            <td className="border-1 border-solid border-gray-600 !text-left">
              <strong>Objective:</strong> Encourage participation at reputed
              institutes. <br />
              <strong>Guidelines:</strong>
              <ul>
                <li>
                  Reimbursement up to ₹2,000 per student per competition.
                </li>
                <li>Proof of registration required, verified by authority.</li>
                <li>
                  Competitions must be at reputed institutes (IIM, IIT, XLRI,
                  etc.).
                </li>
              </ul>
              <strong>Assumptions:</strong>
              <ul>
                <li>50 students, 1 competition each.</li>
                <li>40 registrations @ ₹1,500, 10 registrations @ ₹2,000.</li>
              </ul>
              <strong>Estimated Costs:</strong>
              40 × ₹1,500 = ₹60,000 <br />
              10 × ₹2,000 = ₹20,000 <br />
              <strong>Total: ₹80,000</strong>
            </td>
          </tr>

          {/* Club Operational Costs */}
          <tr className='border-1 border-solid border-white'>
            <th>Club Operational Costs</th>
            <td className="border-1 border-solid border-gray-600 !text-left">
              <strong>Objective:</strong> Support ECHO Club activities with
              minimal operational expenses. <br />
              <strong>Components:</strong>
              <ul>
                <li>Promotional materials (₹25,000)</li>
                <li>Admin (₹15,000)</li>
                <li>Miscellaneous (₹10,000)</li>
              </ul>
              <strong>Total: ₹50,000</strong>
            </td>
          </tr>
          
        </tbody>
      </table>
       <table className="custom-table">
          <thead>
            <tr className="bg-blue-500 text-white font-bold text-lg">
              <th className="p-3">Expected Outcomes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 border flex flex-col gap-1.5 max-h-52 overflow-y-auto">
                <ul className="text-left">
                    <li>Increased Participation: Target 50 students participating in 50 competitions, enhancing JSB’s visibility at premier institutes.</li>
                    <li>Skill Development: Exposure to high-calibre competitions will build skills in leadership, problem-solving, and teamwork.</li>
                    <li>Brand Building: Student achievements at reputed institutions will strengthen JSB’s national reputation.</li>
                    <li>Student Engagement: The ECHO Club will foster a culture of active participation and collaboration.</li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};
