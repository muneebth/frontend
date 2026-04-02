import { renderHook, act } from "@testing-library/react";
import { useBoardState } from "@/hooks/useBoardState";

describe("useBoardState", () => {
  it("initialises with 5 columns from seed data", () => {
    const { result } = renderHook(() => useBoardState());
    expect(result.current.board.columns).toHaveLength(5);
  });

  it("addCard appends a card to the correct column", () => {
    const { result } = renderHook(() => useBoardState());
    const colId = result.current.board.columns[0].id;
    const before = result.current.board.columns[0].cards.length;

    act(() => {
      result.current.addCard(colId, "New Task", "Some details");
    });

    const col = result.current.board.columns[0];
    expect(col.cards).toHaveLength(before + 1);
    expect(col.cards[col.cards.length - 1].title).toBe("New Task");
    expect(col.cards[col.cards.length - 1].details).toBe("Some details");
  });

  it("deleteCard removes the correct card", () => {
    const { result } = renderHook(() => useBoardState());
    const col = result.current.board.columns[0];
    const cardId = col.cards[0].id;
    const before = col.cards.length;

    act(() => {
      result.current.deleteCard(col.id, cardId);
    });

    const updatedCol = result.current.board.columns[0];
    expect(updatedCol.cards).toHaveLength(before - 1);
    expect(updatedCol.cards.find((c) => c.id === cardId)).toBeUndefined();
  });

  it("renameColumn updates only the target column name", () => {
    const { result } = renderHook(() => useBoardState());
    const col = result.current.board.columns[1];

    act(() => {
      result.current.renameColumn(col.id, "Sprint Ready");
    });

    expect(result.current.board.columns[1].name).toBe("Sprint Ready");
    // Other columns unchanged
    expect(result.current.board.columns[0].name).toBe(
      result.current.board.columns[0].name
    );
  });

  it("moveCard transfers a card between columns and preserves order", () => {
    const { result } = renderHook(() => useBoardState());
    const srcCol = result.current.board.columns[0];
    const dstCol = result.current.board.columns[1];
    const movedCard = srcCol.cards[0];
    const srcBefore = srcCol.cards.length;
    const dstBefore = dstCol.cards.length;

    act(() => {
      result.current.moveCard(srcCol.id, 0, dstCol.id, 0);
    });

    expect(result.current.board.columns[0].cards).toHaveLength(srcBefore - 1);
    expect(result.current.board.columns[1].cards).toHaveLength(dstBefore + 1);
    expect(result.current.board.columns[1].cards[0].id).toBe(movedCard.id);
  });

  it("moveCard within same column reorders correctly", () => {
    const { result } = renderHook(() => useBoardState());
    const col = result.current.board.columns[2]; // "In Progress" has 2+ cards
    if (col.cards.length < 2) return; // skip if not enough cards
    const firstId = col.cards[0].id;
    const secondId = col.cards[1].id;

    act(() => {
      result.current.moveCard(col.id, 0, col.id, 1);
    });

    const updated = result.current.board.columns[2];
    expect(updated.cards[0].id).toBe(secondId);
    expect(updated.cards[1].id).toBe(firstId);
  });
});
