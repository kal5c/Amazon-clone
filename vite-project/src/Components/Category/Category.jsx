import React from "react";
import { categoryfullinfos } from "./categoryfullinfos";
import CategoryCard from "./CategoryCard";
import classes from "./Category.module.css";


function Category() {
  return (
    <section className={classes.category_container}>
      {categoryfullinfos.map((infos) => (
        <CategoryCard key={infos.name} data={infos} />
      ))}
    </section>
  );
}

export default Category;
