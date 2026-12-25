import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrainStationIcon = defineComponent({
  name: 'TrainStationIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '9', width: '30', height: '27', rx: '6', fill: '#264653' }));
      children.push(h('rect', { x: '13', y: '18', width: '22', height: '8', rx: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M17 12H31', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '15', cy: '31', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '31', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M16 36L12 41M32 36L36 41', fill: 'none', 'stroke-width': sw(4) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default TrainStationIcon;
