"use client";

import {
  DndContext,
  closestCenter,
  DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import {
  Committee,
} from "@/lib/types/committee";

import CommitteeItem from "./CommitteeItem";
import EmptyState from "../common/EmptyState";

interface Props {
  committees: Committee[];

  onEdit: (committee: Committee) => void;

  onDelete: (committee: Committee) => void;

  onReorder: (committees: Committee[]) => void;
}

export default function CommitteeList({
  committees,
  onEdit,
  onDelete,
  onReorder,
}: Props) {

  function handleDragEnd(
    event: DragEndEvent
  ) {

    const { active, over } = event;

    if (!over) return;

    if (active.id === over.id) return;

    const oldIndex =
      committees.findIndex(
        (item) => item.id === active.id
      );

    const newIndex =
      committees.findIndex(
        (item) => item.id === over.id
      );

    const reordered =
      arrayMove(
        committees,
        oldIndex,
        newIndex
      ).map((item, index) => ({
        ...item,
        display_order: index + 1,
      }));

    onReorder(reordered);

  }

  if (committees.length === 0) {

    return (

      <EmptyState
        title="Tiada Ahli"
        description="Klik Tambah Ahli untuk menambah ahli jawatankuasa."
      />

    );

  }

  return (

    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >

      <SortableContext
        items={committees.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >

        <div className="space-y-5">

          {committees.map((committee) => (

            <CommitteeItem
              key={committee.id}
              committee={committee}
              onEdit={onEdit}
              onDelete={onDelete}
            />

          ))}

        </div>

      </SortableContext>

    </DndContext>

  );

}