import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPackageType } from "../../services/api/packagesApi";
import EventTemplate from "../../components/events/EventTemplate";

export default function EventDetails() {
  const { typeId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getPackageType(typeId).then(res => setData(res.data));
  }, [typeId]);

  if (!data) return <p>Loading...</p>;

  return <EventTemplate event={data} />;
}
