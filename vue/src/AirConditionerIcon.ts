import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AirConditionerIcon = defineComponent({
  name: 'AirConditionerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '9', width: '36', height: '19', rx: '5', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M10 28L13 21H35L38 28Z', fill: '#264653' }));
      children.push(h('rect', { x: '29', y: '13', width: '8', height: '4', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M15 34Q15 38 11 39M24 34V40M33 34Q33 38 37 39', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3.5) }));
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

export default AirConditionerIcon;
