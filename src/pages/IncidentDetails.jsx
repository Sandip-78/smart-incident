import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { apiRequest } from "@/services/api";
import { div } from "framer-motion/client";

function formatDateTime(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function Field({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="text-sm">{value ?? "—"}</p>
    </div>
  );
}

function StatusPill({ status }) {
  const normalized = (status || "").toString().toLowerCase();
  const label = status || "Unknown";

  const tone =
    normalized === "resolved" || normalized === "closed"
      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
      : normalized === "in review" ||
        normalized === "review" ||
        normalized === "triage"
      ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
      : "bg-primary/10 text-primary border-primary/20";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs ${tone}`}
    >
      {label}
    </span>
  );
}

export default function IncidentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const [incident, setIncident] = useState(
    () => location.state?.incident ?? null
  );
  const [incidents, setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(
    Boolean(id) && !location.state?.incident
  );
  const [error, setError] = useState("");

  useEffect(() => {
	console.log('hii')
    console.log("incident:", incident);
	console.log("incidents:", incidents);
  }, [incident,incidents]);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setIsLoading(true);
      setError("");

      try {
        const data = await apiRequest(`/incidents/my`);
        console.log("lele", data.data);
        if (ignore) return;
		setIncident(data.data);
		setIncidents(data.data);
        // If backend returns an array of incidents
        // if (Array.isArray(data)) {
        //   if (id) {
        //     const found = data.find(
        //       (it) => String(it.id || it._id) === String(id)
        //     );
        //     if (found) setIncident(found);
        //     else setError("Incident not found.");
        //   } else {
        //     setIncidents(data.data);
        //   }
        // } else if (data && typeof data === "object") {
        //   // Single incident object
        //   if (id) setIncident(data);
        //   else setIncidents([data]);
        // } else {
        //   if (id) setError("Incident not found.");
        // }
      } catch (err) {
        if (ignore) return;
        setError(err?.message || "Failed to load incident details.");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="container mx-auto px-6 py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight">
                Incident Details
              </h1>
              {incident?.status && <StatusPill status={incident.status} />}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              View full incident information and context.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              type="button"
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
            <Button type="button" onClick={() => navigate("/report-incident")}>
              Report New
            </Button>
          </div>
        </div>


        

      

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {incidents.length>0 && incidents.map((item)=>(
				<div>
					<h1>{item.title}</h1>
					<p>{item.description}</p>
					<p>{item.status}</p>
				</div>
			))}

          
        
		
		</div>
      </main>
    </div>
  );
}
