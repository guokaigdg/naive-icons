import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailQuestionIcon = defineComponent({
  name: 'MailQuestionIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '13', width: '32', height: '26', rx: '5', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M9 16L23 27L38 16', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '33', cy: '15', r: '9', fill: '#264653', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M30 12Q31 9 35 11Q37 13 33 15', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '33', cy: '19', r: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default MailQuestionIcon;
