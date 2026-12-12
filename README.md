<img src="./assets/icon.png" alt="Storage.Timeline icon" width="96" align="right">

# React.js Storage.Timeline Widgets

## Introduction
`Storage.Timeline` is a database for handling time series (timeline) data.
Further documentation on the database can be found here:
https://github.com/vitche/documentation-storage-timeline

|                |                                         |
|----------------|-----------------------------------------|
| **Author #1**: | Andrew Mikhailov <andrew@vitche.com>    |
| **Author #2**: | Herman Stepanov <germantv663@gmail.com> |
| **Version**:   | 1.0                                     |
| **Date**:      | 2024.03.02                              |

<img src="./time-series.png" style="width: 317px; float: right; padding: 25px;">

## Visualising time series data with UI components

In data analysis and monitoring, the ability to visualise and interact with time series data is paramount. `Storage.Timeline` is a robust database designed specifically for handling time series (timeline) data, offering a solid foundation for storing and retrieving temporal data points efficiently. To make full use of `Storage.Timeline`, developers and users alike need a comprehensive and convenient user interface (UI) that allows intuitive navigation and visualisation of time series data.

### The importance of a UI in time series analysis

Time series data is, by its nature, vast and complex, often comprising countless data points across a continuous span of time. The sheer volume of data can be overwhelming, making it difficult to discern patterns, trends and anomalies. A well-designed UI bridges this gap by providing tools and visualisations that turn raw data into understandable and actionable insights.

### Features of an effective time series UI

An effective UI for navigating `Storage.Timeline` data should include the following features:

- **Easy navigation of the storage's schemas:** A `Storage.Timeline` database is designed to contain multiple schemas, which model the target domain from a time series perspective. Navigating between them must therefore be convenient.
- **Interactive time range selection:** Users should be able to select and adjust the time range of the data they wish to view, so that they can focus on specific intervals of interest.
- **Zoom and pan:** To examine data at various levels of granularity, the UI should offer zooming and panning, allowing users to drill down into detailed views or out to broader overviews with ease.
- **Real-time data streaming:** For applications that need up-to-the-minute data, the UI should support real-time streaming, updating visualisations dynamically as new data arrives.
- **Customisable data plots:** Different use cases call for different types of visualisation (e.g. line charts, bar charts and heat maps). A versatile UI should offer a variety of customisable data plots to suit various analytical needs.
- **Annotations and event markers:** Users often need to note significant events or anomalies in the data. The UI should allow annotations and event markers to be placed in the visualisations for easy reference and analysis.
- **Responsive design:** With the growing use of mobile devices for data analysis, the UI must be responsive, ensuring a seamless experience on desktops, tablets and smartphones.

## UI use cases

### Integrating the `Storage.Timeline` widget into any website
The UI widgets need to be designed so that it is possible to:
- Place widgets on any third-party website that supports `React.js`.
- Display the `Unconnected Widget`, which connects to a database specified by the user.
- Display the `Connected Store Widget`, which immediately displays all schemas in the specified store.
- Display the `Connected Schema Widget`, which immediately displays all timelines in the specified store and schema.
- Display the `Connected Timeline Widget`, which immediately displays all timeline values in the specified store, schema and timeline.
- Navigate from the unconnected widget to the store widget, and then on to the schema and timeline widgets.

### Connecting to the database
To display the contents of a particular `Storage.Timeline` store:

1. The user enters the URL of the database, for either the version 1 or the version 2 API, e.g. https://europe-west1-hype-dev.cloudfunctions.net/storage-timeline.
2. The user clicks `Connect`.
3. The list of schemas in this `Storage.Timeline` store is displayed.

### Navigating the `Store`
The `Connected Store Widget` displays a list of all the schemas in the store. Each schema can be clicked.

### Navigating the `Schema`
The `Connected Schema Widget` displays a list of all the timelines in the schema. Each timeline can be clicked.

### Navigating the `Timeline`
- The `Connected Timeline Widget` displays a list of all the timeline's data.
- The format of the timeline values can be chosen:
  - a string;
  - a number;
  - a JSON document.
- A value can be copied to the clipboard.
- A value can be downloaded as a file.
- **Planned:** additional chart plug-ins that display the time series data. One plug-in, which displays biological activity data, is already available.
- **Planned:** applying the `In-Browser Aggregate Computation` to the time series data.

## Running the demo
The `demo/` folder contains a small page that renders the `StorageTimelineWidget` straight from `src/`, so that you can see and try out the widget while working on it.

```bash
yarn install   # install the dependencies
yarn dev       # start the demo at http://localhost:5173/
```

Changes made in `src/` are hot-reloaded in the browser. To try out the widget, enter a database URL (e.g. https://europe-west1-hype-dev.cloudfunctions.net/storage-timeline) and click `Connect`.

The widget works with both kinds of `Storage.Timeline` server and detects which one it is connected to:
- a cloud function, where every request goes to the URL entered (e.g. https://europe-west1-hype-dev.cloudfunctions.net/storage-timeline);
- a standalone `Storage.Timeline` node with `/storage/list`, `/schema/list` and `/timeline/all/...` endpoints (e.g. https://34.44.158.214:82/). If the node uses a self-signed certificate, open its URL in the browser once and accept the certificate before connecting.

From a node, timeline values are loaded in the `Storage.Timeline` binary format (`Content-Type: application/storage-timeline`) rather than as JSON, falling back to JSON if the node does not support it. Nodes produce the binary format far faster: a 64 MB timeline loads in about 20 seconds, whereas as JSON it takes about 2 minutes 20 seconds (and nothing arrives for the first 2 minutes). The records are parsed by a TypeScript port of the parser in [wasm_storage_timeline](https://github.com/vitche/wasm_storage_timeline); in testing it returned identical records about 20 times faster than the WASM module, and it needs no extra 2 MB download.

The demo is for development only: it is not part of the build output and is not published to npm.

## Styling
The widget follows the *Dark Operations Dashboard Identity* brand book: dark surfaces with glowing analytical colours. Its colours are defined as CSS custom properties on `.main-widget`, so they do not affect the rest of the host page.

The widget uses the brand fonts Inter (headings) and JetBrains Mono (dashboard text and data values) but does not bundle them. Load both fonts in the host app (the demo uses the `@fontsource/inter` and `@fontsource/jetbrains-mono` packages); otherwise the widget falls back to the system fonts. For the full effect, place the widget on a dark page rather than a white one.

## Building the library
```bash
yarn build     # compiles src/ into dist/ and copies the CSS files
```

## Component diagram
The project's component diagram is shown below:
![./components.png](./components.png)

## Conclusion

A comprehensive and convenient UI for `Storage.Timeline` is not a luxury but a necessity for anyone who wants to harness the power of time series data. Such an interface enables developers, analysts and business users to make informed decisions based on clear, interactive visualisations of temporal data. As `Storage.Timeline` continues to evolve, so should the tools we use to work with it, so that we can continue to unlock the full potential of time series analysis.
