import React, { useState } from "react";
import { Send } from "lucide-react";
import { BadgeLib } from "@/atoms/badge/badge-lib";
import { ButtonLib } from "@/atoms/button/button-lib";
import { CheckboxLib } from "@/atoms/checkbox/checkbox-lib";
import { ToggleSwitchLib } from "@/atoms/toggle-switch/toggle-switch-lib";
import { CalloutLib } from "@/molecules/callout/callout-lib";
import { InputLib } from "@/molecules/input/input-lib";
import { PersonListLib } from "@/molecules/person/person-lib";
import { ProportionBarLib } from "@/molecules/proportion-bar/proportion-bar-lib";
import { RadioCardsLib } from "@/molecules/radio-cards/radio-cards-lib";
import { RangeStepperLib } from "@/molecules/range-stepper/range-stepper-lib";
import { SelectLib } from "@/molecules/select/select-lib";
import { tabPanelProps } from "@/molecules/tabs/tab-panel-props";
import { TabsLib } from "@/molecules/tabs/tabs-lib";
import { LazyLineChartLib } from "@/organisms/chart/lazy-charts";
import { ConversationLib } from "@/organisms/conversation/conversation-lib";
import { useNotifications } from "@/organisms/notification/notification-lib";
import { TableLib, type ColumnDef } from "@/organisms/table/table-lib";

type Order = { id: string; customer: string; city: string; status: "Shipped" | "Preparing" | "Late" };

const ORDERS: Order[] = [
    { id: "128", customer: "Alice Martin", city: "Lyon", status: "Shipped" },
    { id: "129", customer: "Bruno Petit", city: "Lille", status: "Preparing" },
    { id: "130", customer: "Chloe Roux", city: "Nantes", status: "Late" },
    { id: "131", customer: "David Leroy", city: "Paris", status: "Shipped" },
];

const STATUS_VARIANT = { Shipped: "primary", Preparing: "tertiary", Late: "secondary" } as const;

const COLUMNS: ColumnDef<Order>[] = [
    { id: "id", header: "Order", cell: (order) => `#${order.id}`, width: 80 },
    { id: "customer", header: "Customer", cell: (order) => order.customer },
    { id: "status", header: "Status", cell: (order) => <BadgeLib text={order.status} variant={STATUS_VARIANT[order.status]} /> },
];

const DELIVERIES = [
    { label: "Jan", value: 82 }, { label: "Feb", value: 96 }, { label: "Mar", value: 91 }, { label: "Apr", value: 118 },
    { label: "May", value: 134 }, { label: "Jun", value: 128 }, { label: "Jul", value: 156 },
];

const CARRIERS = [
    { id: "bike", label: "Bike", value: 46, color: "var(--lana-chart-1)" },
    { id: "van", label: "Van", value: 38, color: "var(--lana-chart-6)" },
    { id: "pickup", label: "Pickup", value: 16, color: "var(--lana-chart-5)" },
];

const MESSAGES = [
    { id: "1", author: "Alice Martin", text: "Has order 130 left?" },
    { id: "2", author: "You", text: "Not yet, the van leaves at 2 pm.", outgoing: true },
    { id: "3", author: "Alice Martin", text: "Perfect, thank you!" },
];

const TINTS = [
    { id: "lana", label: "Lana", color: "#2b5aa6" },
    { id: "teal", label: "Teal", color: "#0f6e67" },
    { id: "plum", label: "Plum", color: "#7b2d6b" },
    { id: "clay", label: "Clay", color: "#9a3f1c" },
];

const Card = ({ children }: { children: React.ReactNode }) => <div className="landing-card">{children}</div>;

function OrdersCard() {
    const [tab, setTab] = useState("today");
    const orders = tab === "today" ? ORDERS : ORDERS.filter((order) => order.status === "Late");
    return (
        <Card>
            <TabsLib
                tabs={[{ id: "today", label: "Today", badge: 4 }, { id: "late", label: "Late", badge: 1 }]}
                activeId={tab}
                onChange={setTab}
                ariaLabel="Orders"
                idPrefix="showcase"
            />
            <div {...tabPanelProps("showcase", tab)}>
                <TableLib rows={orders} columns={COLUMNS} getRowKeyAction={(order) => order.id} mobileLayout="scroll" />
            </div>
        </Card>
    );
}

function NewOrderCard() {
    const { notify } = useNotifications();
    const [customer, setCustomer] = useState("");
    const [city, setCity] = useState("");
    const [gift, setGift] = useState(true);
    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        notify({ message: `Order created for ${customer}.`, variant: "success" });
        setCustomer("");
    };
    return (
        <Card>
            <form className="landing-form" onSubmit={submit}>
                <h3>New order</h3>
                <InputLib label="Customer" placeholder="Name" value={customer} onChange={setCustomer} required />
                <SelectLib
                    label="City"
                    placeholder="Choose a city"
                    options={["Lyon", "Lille", "Nantes", "Paris"].map((name) => ({ value: name, label: name }))}
                    value={city}
                    onChange={setCity}
                />
                <CheckboxLib label="Gift wrapping" isChecked={gift} onToggle={() => setGift(!gift)} />
                <ButtonLib type="submit" text="Create the order" icon={Send} />
            </form>
        </Card>
    );
}

function DeliveryCard() {
    const [speed, setSpeed] = useState("standard");
    const [discount, setDiscount] = useState(10);
    const [alerts, setAlerts] = useState(true);
    return (
        <Card>
            <RadioCardsLib
                legend="Delivery"
                className="landing-radio"
                options={[
                    { id: "standard", label: "Standard", description: "Three days." },
                    { id: "express", label: "Express", description: "Tomorrow." },
                ]}
                value={speed}
                onSelect={setSpeed}
            />
            <RangeStepperLib label="Discount" value={discount} onChange={setDiscount} max={50} step={5} valueLabel={discount === 0 ? "none" : `${discount}%`} muted={discount === 0} />
            <ToggleSwitchLib label="Warn me about delays" isActive={alerts} onToggle={() => setAlerts(!alerts)} />
        </Card>
    );
}

/** Real components on a page as they would be in an application, all usable, in the chosen color. */
export default function Showcase() {
    const [tint, setTint] = useState("lana");
    return (
        <>
            <fieldset className="landing-tints">
                <legend>Try another color</legend>
                {TINTS.map(({ id, label, color }) => (
                    <label key={id}>
                        <input type="radio" name="tint" checked={id === tint} onChange={() => setTint(id)} />
                        <span aria-hidden="true" style={{ background: color }} />
                        {label}
                    </label>
                ))}
            </fieldset>
            <div className="landing-showcase" data-tint={tint}>
                <div>
                    <Card><LazyLineChartLib title="Deliveries" subtitle="Per month" data={DELIVERIES} height={210} className="landing-chart" /></Card>
                    <OrdersCard />
                </div>
                <div>
                    <NewOrderCard />
                    <Card>
                        <h3>Carriers</h3>
                        <ProportionBarLib segments={CARRIERS} ariaLabel="Orders by carrier: bike 46, van 38, pickup 16." />
                    </Card>
                    <Card><PersonListLib ariaLabel="Team" people={[{ id: "a", name: "Emma Moreau", tag: "Warehouse" }, { id: "b", name: "Hugo Michel", tag: "Support" }]} /></Card>
                </div>
                <div>
                    <DeliveryCard />
                    <CalloutLib variant="warning" title="Strike on Friday">Deliveries by van may arrive a day late.</CalloutLib>
                    <Card><ConversationLib messages={MESSAGES} hideHeader /></Card>
                </div>
            </div>
        </>
    );
}
