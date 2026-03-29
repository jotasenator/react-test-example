interface ReservationInfo {
  name: string;
  checkin: string;
  checkout: string;
}

interface ReservationProps {
  infoList: ReservationInfo[];
}

export const Reservation = ({ infoList }: ReservationProps) => {
  return (
    <>
      {infoList.map(({ name, checkin, checkout }, index) => (
        <div key={index}>
          <p>name: {name}</p>
          <p>Check-in Date: {checkin}</p>
          <p>Check-out Date: {checkout}</p>
        </div>
      ))}
    </>
  );
};
