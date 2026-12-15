/* eslint-disable array-callback-return */
/**
 * QCObjects Framework SDK
 * ________________
 *
 * Author: Jean Machuca <correojean@gmail.com>
 *
 * Cross Browser Javascript Framework for MVC Patterns
 * QCObjects is licensed under the MIT License
 * [LICENSE] (https://github.com/QCObjects/qcobjects-sdk/blob/main/LICENSE.txt)
 *
 * Copyright (C) 2015 Jean Machuca,<correojean@gmail.com>
 *
 * Everyone is permitted to copy and distribute verbatim copies of this
 * license document, but changing it is not allowed.
*/
"use strict";

import { Component, Package, Tag } from "qcobjects";
import { Fade, MoveXInFromLeft, MoveXInFromRight, MoveYInFromBottom } from "./org.qcobjects.effects";
export class BasicLayout extends Component {
  name = "basic-layout";
  tplsource = "inline";
  template = `
  <style>
  * {
      box-sizing: border-box;
    }
  body {
    font-family: Arial, Helvetica, sans-serif;
  }
  header {
    padding: 30px;
    text-align: center;
    font-size: 20px;
  }
  nav {
    float: left;
    width: 30%;
    height: 1080px;
    padding: 20px;
  }
  nav ul {
    list-style-type: none;
    padding: 0;
  }
  article {
    float: left;
    padding: 20px;
    width: 70%;
  }
  section:after {
    content: "";
    display: table;
    clear: both;
  }
  footer {
    padding: 10px;
    text-align: center;
  }
  </style>
  `;

  coloredBorder() {
    /*
    * A helper function to visualize the layout borders
    * Usage: BasicLayout.coloredBorder()
    */
    setTimeout(function () {
      Tag("nav").map((element: HTMLElement) => { element.style.border = "20px solid #3333"; });
      Tag("nav").map((element: HTMLElement) => { element.style.backgroundColor = "#129999"; });
      Tag("component>footer").map((element: HTMLElement) => { element.style.background = "#876"; });
      Tag("component>div").map((element: HTMLElement) => { element.style.border = "3px dashed #fff"; });
      Tag("component>section").map((element: HTMLElement) => { element.style.border = "3px solid #000"; });
      Tag("component>section").map((element: HTMLElement) => { element.style.backgroundColor = "#fffaaa"; });

      Tag("component>article").map((element: HTMLElement) => { element.style.border = "3px dotted #000"; });
      Tag("component>header").map((element: HTMLElement) => { element.style.background = "#789"; });
      Tag("component>footer").map((element: HTMLElement) => { element.style.background = "#876"; });
      Tag("component>article:nth-child(1)").map((element: HTMLElement) => { element.style.border = "1px solid #444"; });
      Tag("component>article:nth-child(1)").map((element: HTMLElement) => { element.style.backgroundColor = "#555aaa"; });
      Tag("component>article:nth-child(2)").map((element: HTMLElement) => { element.style.backgroundColor = "#aaa333"; });
      Tag("component>article:nth-child(3)").map((element: HTMLElement) => { element.style.backgroundColor = "#54da82"; });
      Tag("*").map((element: HTMLElement) => { element.style.color = "#fff"; });


      Tag("component>article").map((element: HTMLElement) => Fade.apply(element, 0, 1));
      Tag("component>footer").map((element: HTMLElement) => Fade.apply(element, 0, 1));
      Tag("component>header").map((element: HTMLElement) => Fade.apply(element, 0, 1));
      Tag("nav").map((element: HTMLElement) => { element.style.display = "block"; element.style.width = element.offsetParent?.scrollWidth.toString() || element.clientWidth.toString(); MoveXInFromLeft.apply(element); });
      Tag("component>article").map((element: HTMLElement) => { element.style.display = "block"; element.style.height = element.offsetParent?.scrollHeight.toString() || element.clientHeight.toString(); MoveYInFromBottom.apply(element); });
      Tag("component>article:nth-child(2)").map((element: HTMLElement) => { element.style.display = "block"; element.style.width = element.offsetParent?.scrollWidth.toString() || element.clientWidth.toString(); MoveXInFromRight.apply(element); });
    }, 300);
  }


}

Package("org.qcobjects.tools.layouts", [
  BasicLayout

]);
