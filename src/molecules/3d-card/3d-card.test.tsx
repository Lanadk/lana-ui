import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { CardBody, CardContainer, CardItem } from "@/molecules/3d-card/3d-card";

it("tilts towards the mouse, lifts its items, and comes back when it leaves", () => {
    render(<CardContainer className="card"><CardBody><CardItem translateZ={50} as="p">Title</CardItem></CardBody></CardContainer>);
    const title = screen.getByText("Title");
    const card = title.closest<HTMLElement>(".card")!;
    card.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;
    expect(title.tagName).toBe("P");

    fireEvent.mouseEnter(card);
    fireEvent.mouseMove(card, { clientX: 100, clientY: 50 });
    expect(card.style.transform).toBe("rotateY(2deg) rotateX(0deg)");
    expect(title.style.transform).toContain("translateZ(50px)");

    fireEvent.mouseLeave(card);
    expect(card.style.transform).toBe("rotateY(0deg) rotateX(0deg)");
    expect(title.style.transform).toContain("translateZ(0px)");
});

it("refuses an item outside a card", () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<CardItem>Alone</CardItem>)).toThrow("useMouseEnter");
});
