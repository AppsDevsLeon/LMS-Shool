'use client'
import React, { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";

const PRICE_OPTIONS = [
  { label: "Gratis", value: "free" },
  { label: "De pago", value: "paid" },
];

const CATEGORY_OPTIONS = [
  { id: 1, label: "Diseño", value: "design" },
  { id: 3, label: "Desarrollo", value: "development" },
  { id: 4, label: "Marketing", value: "marketing" },
  { id: 5, label: "TI y software", value: "it-software" },
  { id: 6, label: "Desarrollo personal", value: "personal-development" },
  { id: 7, label: "Negocios", value: "business" },
  { id: 8, label: "Fotografía", value: "photography" },
  { id: 9, label: "Música", value: "music" },
];

const FilterCourse = () => {
  const [filter, setFilter] = useState({
    categories: ["development"],
    price: ["free"],
    sort: "",
  });

  // Aplica/quita un valor del arreglo de filtros (categorías o precio)
  const applyArrayFilter = ({ type, value }) => {
    const isFilterApplied = filter[type].includes(value);

    if (isFilterApplied) {
      setFilter((prev) => ({
        ...prev,
        [type]: prev[type].filter((v) => v !== value),
      }));
    } else {
      setFilter((prev) => ({
        ...prev,
        [type]: [...prev[type], value],
      }));
    }
  };

  return (
    <div className="hidden lg:block">
      <Accordion defaultValue={["categories"]} type="multiple">
        {/* Filtro: Categorías */}
        <AccordionItem value="categories">
          <AccordionTrigger className="py-3 text-sm text-gray-400 hover:text-gray-500">
            <span className="font-medium text-gray-900">Categorías</span>
          </AccordionTrigger>

          <AccordionContent className="pt-6 animate-none">
            <ul className="space-y-4">
              {CATEGORY_OPTIONS.map((option, optionIdx) => {
                const inputId = `category-${optionIdx}`;
                const checked = filter.categories.includes(option.value);

                return (
                  <li key={option.value} className="flex items-center">
                    <Checkbox
                      id={inputId}
                      aria-label={`Categoría ${option.label}`}
                      checked={checked}
                      // onCheckedChange recibe boolean | "indeterminate"
                      onCheckedChange={(val) => {
                        // Normaliza a booleano
                        const next = val === true;
                        // Si el usuario marcó, añadimos; si desmarcó, quitamos
                        applyArrayFilter({
                          type: "categories",
                          value: option.value,
                        });
                      }}
                    />
                    <label
                      htmlFor={inputId}
                      className="ml-3 text-sm text-gray-600 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>

        {/* Filtro: Precio */}
        <AccordionItem value="price">
          <AccordionTrigger className="py-3 text-sm text-gray-400 hover:text-gray-500">
            <span className="font-medium text-gray-900">Precio</span>
          </AccordionTrigger>

          <AccordionContent className="pt-6 animate-none">
            <ul className="space-y-4">
              {PRICE_OPTIONS.map((option, optionIdx) => {
                const inputId = `price-${optionIdx}`;
                const checked = filter.price.includes(option.value);

                return (
                  <li key={option.value} className="flex items-center">
                    <Checkbox
                      id={inputId}
                      aria-label={`Precio ${option.label}`}
                      checked={checked}
                      onCheckedChange={() => {
                        applyArrayFilter({
                          type: "price",
                          value: option.value,
                        });
                      }}
                    />
                    <label
                      htmlFor={inputId}
                      className="ml-3 text-sm text-gray-600 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default FilterCourse;
