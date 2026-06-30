export type EventItem = {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: EventItem[] = [
    {
        image: "/images/event1.png",
        title: "React Conf 2026",
        slug: "react-conf-2026",
        location: "San Francisco, CA",
        date: "2026-08-15",
        time: "09:00 AM"
    },
    {
        image: "/images/event2.png",
        title: "KubeCon Europe",
        slug: "kubecon-europe-2026",
        location: "Amsterdam, Netherlands",
        date: "2026-09-22",
        time: "10:00 AM"
    },
    {
        image: "/images/event3.png",
        title: "AWS re:Invent",
        slug: "aws-reinvent-2026",
        location: "Las Vegas, NV",
        date: "2026-11-30",
        time: "08:30 AM"
    },
    {
        image: "/images/event4.png",
        title: "PyCon LatAm",
        slug: "pycon-latam-2026",
        location: "São Paulo, Brazil",
        date: "2026-10-10",
        time: "09:15 AM"
    },
    {
        image: "/images/event5.png",
        title: "JSWorld Conference",
        slug: "jsworld-conference-2026",
        location: "London, UK",
        date: "2026-07-20",
        time: "01:00 PM"
    },
    {
        image: "/images/event6.png",
        title: "RubyKaigi",
        slug: "rubykaigi-2026",
        location: "Tokyo, Japan",
        date: "2026-12-05",
        time: "11:00 AM"
    },
]